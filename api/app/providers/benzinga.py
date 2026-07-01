"""Benzinga News API v2 provider."""

import logging
from datetime import datetime, timezone

import httpx

from app.config import get_settings
from app.providers.base import ProviderArticle
from app.providers.protocol import NewsProvider

logger = logging.getLogger(__name__)


class BenzingaNewsProvider(NewsProvider):
    """
    Fetches news from Benzinga API v2.
    Docs: https://docs.benzinga.com/benzinga/newsfeed-v2.html
    """

    @property
    def name(self) -> str:
        return "benzinga"

    async def fetch_articles(self) -> list[ProviderArticle]:
        settings = get_settings()

        if not settings.benzinga_api_key:
            raise ValueError(
                "BENZINGA_API_KEY is required when NEWS_PROVIDER=benzinga. "
                "Set the key in api/.env or use NEWS_PROVIDER=mock."
            )

        params = {
            "token": settings.benzinga_api_key,
            "pageSize": settings.benzinga_page_size,
            "displayOutput": "full",
        }

        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.get(
                f"{settings.benzinga_base_url}/news",
                params=params,
                headers={"Accept": "application/json"},
            )
            response.raise_for_status()
            payload = response.json()

        return self._parse_response(payload)

    def _parse_response(self, payload: object) -> list[ProviderArticle]:
        if not isinstance(payload, list):
            logger.warning("Unexpected Benzinga response shape: %s", type(payload))
            return []

        articles: list[ProviderArticle] = []
        for item in payload:
            if not isinstance(item, dict):
                continue
            parsed = self._parse_item(item)
            if parsed:
                articles.append(parsed)

        return articles

    def _parse_item(self, item: dict) -> ProviderArticle | None:
        external_id = str(item.get("id", ""))
        if not external_id:
            return None

        headline = (item.get("title") or "").strip()
        if not headline:
            return None

        body = item.get("body") or item.get("teaser") or None
        url = item.get("url") or None

        published_at = self._parse_datetime(item.get("created"))
        if published_at is None:
            published_at = datetime.now(timezone.utc)

        tickers = self._extract_tickers(item)
        categories = self._extract_categories(item)

        return ProviderArticle(
            external_id=external_id,
            source=self.name,
            headline=headline,
            body=body,
            url=url,
            published_at=published_at,
            related_tickers=tickers,
            categories=categories,
            raw_json=item,
        )

    @staticmethod
    def _parse_datetime(value: object) -> datetime | None:
        if value is None:
            return None
        if isinstance(value, (int, float)):
            return datetime.fromtimestamp(value, tz=timezone.utc)
        if isinstance(value, str):
            normalized = value.replace("Z", "+00:00")
            try:
                return datetime.fromisoformat(normalized)
            except ValueError:
                return None
        return None

    @staticmethod
    def _extract_tickers(item: dict) -> list[str]:
        tickers: list[str] = []
        stocks = item.get("stocks")
        if isinstance(stocks, list):
            for stock in stocks:
                if isinstance(stock, dict):
                    name = stock.get("name")
                    if name:
                        tickers.append(str(name).upper())
                elif isinstance(stock, str):
                    tickers.append(stock.upper())
        return sorted(set(tickers))

    @staticmethod
    def _extract_categories(item: dict) -> list[str]:
        categories: list[str] = []
        channels = item.get("channels")
        if isinstance(channels, list):
            for ch in channels:
                if isinstance(ch, dict) and ch.get("name"):
                    categories.append(str(ch["name"]))
                elif isinstance(ch, str):
                    categories.append(ch)
        tags = item.get("tags")
        if isinstance(tags, list):
            for tag in tags:
                if isinstance(tag, dict) and tag.get("name"):
                    categories.append(str(tag["name"]))
                elif isinstance(tag, str):
                    categories.append(tag)
        return sorted(set(categories))
