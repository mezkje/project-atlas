"""Importance scoring engine — ranks events by market significance, not recency."""

import math
from dataclasses import asdict, dataclass
from typing import Literal

from app.data.ticker_reference import (
    SECTOR_TO_ETF,
    EventScope,
    ImpactDuration,
    lookup_ticker,
)

MACRO_CATEGORIES = frozenset(
    {"macro", "fed", "geopolitical", "commodities", "rates", "inflation", "economy"}
)
MACRO_KEYWORDS = frozenset(
    {"fed", "federal reserve", "cpi", "inflation", "rate cut", "rate hike", "jobs report", "gdp"}
)
SHORT_DURATION_CATEGORIES = frozenset({"earnings", "regulatory"})
LONG_DURATION_CATEGORIES = frozenset({"geopolitical", "commodities", "macro", "fed"})

CONFIDENCE_WEIGHT = {"low": 0.45, "medium": 0.72, "high": 1.0}
DURATION_WEIGHT = {"short": 0.35, "medium": 0.65, "long": 1.0}
SCOPE_WEIGHT = {"macro": 1.0, "sector": 0.68, "company": 0.42}

# Scoring weights — tuned so macro + broad-cap events rank above single-stock noise.
WEIGHTS = {
    "companies": 0.14,
    "market_cap": 0.24,
    "sectors": 0.12,
    "etfs": 0.10,
    "scope": 0.18,
    "confidence": 0.10,
    "duration": 0.12,
}


@dataclass(frozen=True, slots=True)
class ImportanceFactors:
    affected_companies: list[str]
    sectors_affected: list[str]
    etfs_affected: list[str]
    event_scope: EventScope
    impact_duration: ImpactDuration
    confidence_level: Literal["low", "medium", "high"]
    companies_score: float
    market_cap_score: float
    sectors_score: float
    etfs_score: float
    scope_score: float
    confidence_score: float
    duration_score: float
    composite_score: float

    def to_dict(self) -> dict:
        return asdict(self)


@dataclass(frozen=True, slots=True)
class ImportanceResult:
    score: int
    factors: ImportanceFactors


def _collect_tickers(
    analysis: dict,
    related_tickers: list[str],
) -> list[str]:
    seen: set[str] = set()
    ordered: list[str] = []

    for source in (
        related_tickers,
        [c["ticker"] for c in analysis.get("companies_benefit", [])],
        [c["ticker"] for c in analysis.get("companies_negatively_affected", [])],
    ):
        for raw in source:
            symbol = raw.upper().strip()
            if symbol and symbol not in seen:
                seen.add(symbol)
                ordered.append(symbol)

    return ordered


def _infer_event_scope(
    categories: list[str],
    headline: str,
    tickers: list[str],
) -> EventScope:
    cats_lower = {c.lower() for c in categories}
    headline_lower = headline.lower()

    if cats_lower & MACRO_CATEGORIES:
        return "macro"
    if any(kw in headline_lower for kw in MACRO_KEYWORDS):
        return "macro"

    broad_etfs = {"SPY", "QQQ", "IWM", "TLT"}
    if broad_etfs.intersection(tickers) and len(tickers) >= 3:
        return "macro"

    if len(tickers) >= 4 or len({lookup_ticker(t) for t in tickers if lookup_ticker(t)}) >= 2:
        sectors = {
            lookup_ticker(t).sector
            for t in tickers
            if lookup_ticker(t) and not lookup_ticker(t).is_etf
        }
        if len(sectors) >= 2:
            return "sector"
        if len(tickers) >= 3:
            return "sector"

    return "company"


def _infer_duration(
    categories: list[str],
    event_scope: EventScope,
    analysis: dict,
) -> ImpactDuration:
    cats_lower = {c.lower() for c in categories}

    if cats_lower & LONG_DURATION_CATEGORIES or event_scope == "macro":
        unexpected = analysis.get("expected_or_unexpected", {}).get("answer", "")
        if unexpected == "Unexpected":
            return "long"
        return "medium"

    if cats_lower & SHORT_DURATION_CATEGORIES or event_scope == "company":
        return "short"

    if event_scope == "sector":
        return "medium"

    return "medium"


def _companies_component(count: int) -> float:
    return min(1.0, count / 7)


def _market_cap_component(tickers: list[str]) -> float:
    if not tickers:
        return 0.15

    caps: list[float] = []
    for symbol in tickers:
        info = lookup_ticker(symbol)
        if info:
            caps.append(info.market_cap_usd)

    if not caps:
        return 0.25

    log_caps = [math.log10(max(c, 1)) for c in caps]
    avg_log = sum(log_caps) / len(log_caps)
    # ~12.5 = ~3T mega cap, ~9 = ~1B small
    normalized = (avg_log - 9) / 3.5
    return max(0.1, min(1.0, normalized))


def _sectors_from_tickers(tickers: list[str]) -> list[str]:
    sectors: set[str] = set()
    for symbol in tickers:
        info = lookup_ticker(symbol)
        if info:
            if info.is_etf and info.tracks_sector:
                sectors.add(info.tracks_sector)
            elif not info.is_etf:
                sectors.add(info.sector)
    return sorted(sectors)


def _etfs_from_tickers_and_sectors(tickers: list[str], sectors: list[str]) -> list[str]:
    etfs: set[str] = set()

    for symbol in tickers:
        info = lookup_ticker(symbol)
        if info and info.is_etf:
            etfs.add(symbol)

    for sector in sectors:
        etf = SECTOR_TO_ETF.get(sector)
        if etf:
            etfs.add(etf)

    return sorted(etfs)


def score_importance(
    *,
    analysis: dict,
    related_tickers: list[str],
    categories: list[str],
    headline: str,
) -> ImportanceResult:
    """
    Compute a 1–10 importance score from analysis output and article metadata.

    Higher scores = broader market impact, larger affected names, higher confidence.
    """
    tickers = _collect_tickers(analysis, related_tickers)
    event_scope = _infer_event_scope(categories, headline, tickers)
    impact_duration = _infer_duration(categories, event_scope, analysis)

    confidence_level = analysis.get("confidence", {}).get("level", "medium")
    if confidence_level not in CONFIDENCE_WEIGHT:
        confidence_level = "medium"

    sectors = _sectors_from_tickers(tickers)
    etfs = _etfs_from_tickers_and_sectors(tickers, sectors)

    companies_score = _companies_component(len(tickers))
    market_cap_score = _market_cap_component(tickers)
    sectors_score = min(1.0, len(sectors) / 4)
    etfs_score = min(1.0, len(etfs) / 3)
    scope_score = SCOPE_WEIGHT[event_scope]
    confidence_score = CONFIDENCE_WEIGHT[confidence_level]
    duration_score = DURATION_WEIGHT[impact_duration]

    composite = (
        WEIGHTS["companies"] * companies_score
        + WEIGHTS["market_cap"] * market_cap_score
        + WEIGHTS["sectors"] * sectors_score
        + WEIGHTS["etfs"] * etfs_score
        + WEIGHTS["scope"] * scope_score
        + WEIGHTS["confidence"] * confidence_score
        + WEIGHTS["duration"] * duration_score
    )

    # Map composite 0–1 → integer 1–10
    raw_score = 1 + composite * 9
    score = max(1, min(10, round(raw_score)))

    factors = ImportanceFactors(
        affected_companies=tickers,
        sectors_affected=sectors,
        etfs_affected=etfs,
        event_scope=event_scope,
        impact_duration=impact_duration,
        confidence_level=confidence_level,
        companies_score=round(companies_score, 3),
        market_cap_score=round(market_cap_score, 3),
        sectors_score=round(sectors_score, 3),
        etfs_score=round(etfs_score, 3),
        scope_score=round(scope_score, 3),
        confidence_score=round(confidence_score, 3),
        duration_score=round(duration_score, 3),
        composite_score=round(composite, 3),
    )

    return ImportanceResult(score=score, factors=factors)
