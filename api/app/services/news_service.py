"""News ingestion and query services."""

import logging
from uuid import UUID

from sqlalchemy import func, select
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.models.news_article import NewsArticle
from app.providers.base import ProviderArticle
from app.providers.factory import get_news_provider
from app.config import get_settings

logger = logging.getLogger(__name__)


class NewsService:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def list_articles(
        self,
        *,
        limit: int = 50,
        offset: int = 0,
        source: str | None = None,
    ) -> tuple[list[NewsArticle], int]:
        filters = []
        if source:
            filters.append(NewsArticle.source == source)

        count_query = select(func.count(NewsArticle.id))
        if filters:
            count_query = count_query.where(*filters)
        total = (await self.session.execute(count_query)).scalar_one()

        query = (
            select(NewsArticle)
            .options(selectinload(NewsArticle.analysis))
            .order_by(NewsArticle.published_at.desc())
        )
        if filters:
            query = query.where(*filters)

        result = await self.session.execute(query.limit(limit).offset(offset))
        return list(result.scalars().all()), total

    async def get_by_id(self, article_id: UUID) -> NewsArticle | None:
        result = await self.session.execute(
            select(NewsArticle)
            .options(selectinload(NewsArticle.analysis))
            .where(NewsArticle.id == article_id)
        )
        return result.scalar_one_or_none()


class IngestService:
    """Fetches from provider and upserts into PostgreSQL."""

    def __init__(self, session: AsyncSession):
        self.session = session

    async def run(self) -> dict[str, int]:
        provider = get_news_provider()
        logger.info("Fetching news from provider: %s", provider.name)

        try:
            articles = await provider.fetch_articles()
        except Exception:
            logger.exception("Failed to fetch from provider %s", provider.name)
            raise

        inserted = 0
        updated = 0

        for article in articles:
            was_insert = await self._upsert(article)
            if was_insert:
                inserted += 1
            else:
                updated += 1

        await self.session.commit()

        analysis_stats = {"analyzed": 0, "completed": 0, "failed": 0, "scored": 0}
        settings = get_settings()
        if settings.ai_enabled:
            from app.services.analysis_service import AnalysisService
            from app.services.ranking_service import RankingService

            try:
                analysis_stats = await AnalysisService(self.session).analyze_missing()
                scored = await RankingService(self.session).score_missing()
                analysis_stats["scored"] = scored
                await self.session.commit()
            except Exception:
                logger.exception("Analysis batch failed")
                await self.session.rollback()

        logger.info(
            "Ingest complete: fetched=%d inserted=%d updated=%d analysis=%s",
            len(articles),
            inserted,
            updated,
            analysis_stats,
        )

        return {
            "fetched": len(articles),
            "inserted": inserted,
            "updated": updated,
            **analysis_stats,
        }

    async def _upsert(self, article: ProviderArticle) -> bool:
        """Insert or update on conflict. Returns True if this was a new article."""
        existing = await self.session.execute(
            select(NewsArticle.id).where(
                NewsArticle.source == article.source,
                NewsArticle.external_id == article.external_id,
            )
        )
        is_new = existing.scalar_one_or_none() is None

        stmt = (
            insert(NewsArticle)
            .values(
                external_id=article.external_id,
                source=article.source,
                headline=article.headline,
                body=article.body,
                url=article.url,
                published_at=article.published_at,
                related_tickers=article.related_tickers,
                categories=article.categories,
                raw_json=article.raw_json,
            )
            .on_conflict_do_update(
                constraint="uq_news_source_external_id",
                set_={
                    "headline": article.headline,
                    "body": article.body,
                    "url": article.url,
                    "published_at": article.published_at,
                    "related_tickers": article.related_tickers,
                    "categories": article.categories,
                    "raw_json": article.raw_json,
                    "received_at": func.now(),
                },
            )
        )
        await self.session.execute(stmt)
        return is_new
