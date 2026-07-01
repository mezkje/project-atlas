"""News provider factory — single entry point for provider selection."""

from app.config import get_settings
from app.providers.benzinga import BenzingaNewsProvider
from app.providers.mock import MockNewsProvider
from app.providers.protocol import NewsProvider


def get_news_provider() -> NewsProvider:
    """
    Return the configured news provider.

    Set NEWS_PROVIDER=mock|benzinga in api/.env.
    """
    settings = get_settings()

    if settings.news_provider == "benzinga":
        return BenzingaNewsProvider()

    return MockNewsProvider()
