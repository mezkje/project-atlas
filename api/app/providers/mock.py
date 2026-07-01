"""Mock news provider for local development without API credentials."""

from datetime import datetime, timedelta, timezone

from app.providers.base import ProviderArticle
from app.providers.protocol import NewsProvider

_MOCK_ARTICLES: list[dict] = [
    {
        "external_id": "mock-fed-rates-001",
        "headline": "Fed holds rates at 5.25%, signals potential September cut",
        "body": (
            "The Federal Reserve kept the federal funds rate unchanged at 5.25% "
            "while updating forward guidance to indicate a higher probability of "
            "a rate cut at the September meeting. Chair Powell noted that inflation "
            "has moved closer to the 2% target but labor market data remains mixed."
        ),
        "url": "https://example.com/news/fed-holds-rates",
        "tickers": ["SPY", "QQQ", "XLF", "TLT"],
        "categories": ["Macro", "Fed"],
        "hours_ago": 1,
    },
    {
        "external_id": "mock-msft-earnings-002",
        "headline": "Microsoft beats Q4 estimates as Azure revenue accelerates",
        "body": (
            "Microsoft reported quarterly earnings that exceeded analyst expectations, "
            "driven by stronger-than-expected Azure cloud growth. The company raised "
            "full-year capex guidance citing AI infrastructure demand."
        ),
        "url": "https://example.com/news/msft-earnings",
        "tickers": ["MSFT", "AMZN", "GOOGL", "XLK"],
        "categories": ["Earnings", "Technology"],
        "hours_ago": 3,
    },
    {
        "external_id": "mock-nvda-supplier-003",
        "headline": "NVIDIA supplier TSMC reports record chip packaging demand",
        "body": (
            "Taiwan Semiconductor Manufacturing Co. reported record advanced packaging "
            "revenue, citing sustained AI accelerator orders. Analysts see positive "
            "read-through for NVIDIA's supply chain heading into the next product cycle."
        ),
        "url": "https://example.com/news/tsmc-packaging",
        "tickers": ["NVDA", "TSM", "AMD", "SOXX"],
        "categories": ["Technology", "Supply Chain"],
        "hours_ago": 5,
    },
    {
        "external_id": "mock-oil-geopolitical-004",
        "headline": "Oil rises 2% on Middle East shipping disruption concerns",
        "body": (
            "Crude oil futures climbed as traders priced in heightened geopolitical risk "
            "to key shipping lanes. Energy equities outperformed broader indices in "
            "pre-market trading."
        ),
        "url": "https://example.com/news/oil-shipping",
        "tickers": ["XLE", "CVX", "XOM", "USO"],
        "categories": ["Geopolitical", "Commodities"],
        "hours_ago": 8,
    },
    {
        "external_id": "mock-aapl-regulatory-005",
        "headline": "EU regulators open new antitrust probe into Apple App Store fees",
        "body": (
            "European Commission officials announced a formal investigation into Apple's "
            "App Store commission structure. Legal experts say remedies could range from "
            "fines to mandated sideloading support in EU markets."
        ),
        "url": "https://example.com/news/apple-eu-antitrust",
        "tickers": ["AAPL", "GOOGL", "META"],
        "categories": ["Regulatory", "Technology"],
        "hours_ago": 12,
    },
]


class MockNewsProvider(NewsProvider):
    """Returns realistic sample articles. Safe for CI and local dev."""

    @property
    def name(self) -> str:
        return "mock"

    async def fetch_articles(self) -> list[ProviderArticle]:
        now = datetime.now(timezone.utc)
        articles: list[ProviderArticle] = []

        for item in _MOCK_ARTICLES:
            published_at = now - timedelta(hours=item["hours_ago"])
            raw = {
                "id": item["external_id"],
                "title": item["headline"],
                "body": item["body"],
                "url": item["url"],
                "stocks": item["tickers"],
                "channels": item["categories"],
                "created": published_at.isoformat(),
                "_provider": "mock",
            }
            articles.append(
                ProviderArticle(
                    external_id=item["external_id"],
                    source=self.name,
                    headline=item["headline"],
                    body=item["body"],
                    url=item["url"],
                    published_at=published_at,
                    related_tickers=item["tickers"],
                    categories=item["categories"],
                    raw_json=raw,
                )
            )

        return articles
