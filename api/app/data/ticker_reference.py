"""Static ticker reference for importance scoring (v1 — no live market data API)."""

from dataclasses import dataclass
from typing import Literal


@dataclass(frozen=True, slots=True)
class TickerInfo:
    name: str
    sector: str
    market_cap_usd: float  # approximate, for weighting
    is_etf: bool = False
    tracks_sector: str | None = None  # sector ETF tracks, if applicable


# Market caps are approximate billions USD for scoring weight only.
TICKER_REFERENCE: dict[str, TickerInfo] = {
    # Broad market ETFs
    "SPY": TickerInfo("S&P 500 ETF", "Broad Market", 600_000, is_etf=True, tracks_sector="Broad Market"),
    "QQQ": TickerInfo("Nasdaq 100 ETF", "Technology", 300_000, is_etf=True, tracks_sector="Technology"),
    "IWM": TickerInfo("Russell 2000 ETF", "Broad Market", 70_000, is_etf=True, tracks_sector="Broad Market"),
    # Sector ETFs
    "XLF": TickerInfo("Financial Select Sector", "Financials", 45_000, is_etf=True, tracks_sector="Financials"),
    "XLK": TickerInfo("Technology Select Sector", "Technology", 80_000, is_etf=True, tracks_sector="Technology"),
    "XLE": TickerInfo("Energy Select Sector", "Energy", 40_000, is_etf=True, tracks_sector="Energy"),
    "SOXX": TickerInfo("Semiconductor ETF", "Technology", 15_000, is_etf=True, tracks_sector="Technology"),
    "TLT": TickerInfo("20+ Year Treasury ETF", "Fixed Income", 50_000, is_etf=True, tracks_sector="Fixed Income"),
    "USO": TickerInfo("Oil Fund", "Energy", 2_000, is_etf=True, tracks_sector="Energy"),
    # Mega-cap equities
    "AAPL": TickerInfo("Apple", "Technology", 3_500),
    "MSFT": TickerInfo("Microsoft", "Technology", 3_200),
    "NVDA": TickerInfo("NVIDIA", "Technology", 3_000),
    "GOOGL": TickerInfo("Alphabet", "Technology", 2_200),
    "AMZN": TickerInfo("Amazon", "Consumer Discretionary", 2_000),
    "META": TickerInfo("Meta Platforms", "Technology", 1_400),
    "AMD": TickerInfo("AMD", "Technology", 250),
    "TSM": TickerInfo("TSMC", "Technology", 900),
    "XOM": TickerInfo("Exxon Mobil", "Energy", 500),
    "CVX": TickerInfo("Chevron", "Energy", 300),
}

# Map equity sectors to representative sector ETFs for scoring.
SECTOR_TO_ETF: dict[str, str] = {
    "Technology": "XLK",
    "Financials": "XLF",
    "Energy": "XLE",
    "Broad Market": "SPY",
    "Fixed Income": "TLT",
    "Consumer Discretionary": "SPY",
    "Consumer Staples": "SPY",
    "Healthcare": "SPY",
    "Industrials": "SPY",
    "Materials": "SPY",
    "Utilities": "SPY",
    "Real Estate": "SPY",
    "Communication Services": "SPY",
}

EventScope = Literal["macro", "sector", "company"]
ImpactDuration = Literal["short", "medium", "long"]


def lookup_ticker(symbol: str) -> TickerInfo | None:
    return TICKER_REFERENCE.get(symbol.upper())


def is_known_etf(symbol: str) -> bool:
    info = lookup_ticker(symbol)
    return info is not None and info.is_etf
