"""Abstract news provider interface."""

from abc import ABC, abstractmethod

from app.providers.base import ProviderArticle


class NewsProvider(ABC):
    """Contract for all news data sources. Implement and register in factory."""

    @property
    @abstractmethod
    def name(self) -> str:
        """Provider identifier stored in news_articles.source."""

    @abstractmethod
    async def fetch_articles(self) -> list[ProviderArticle]:
        """Fetch latest articles from the provider."""
