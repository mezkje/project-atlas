"""AI analysis generation and persistence."""

import logging
from uuid import UUID

from sqlalchemy import or_, select
from sqlalchemy.orm import selectinload

from app.ai.base import AnalysisInput
from app.ai.factory import get_analysis_provider
from app.models.article_analysis import ArticleAnalysis
from app.models.news_article import NewsArticle
from app.config import get_settings
from app.services.ranking_service import RankingService
from sqlalchemy.ext.asyncio import AsyncSession

logger = logging.getLogger(__name__)


class AnalysisService:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def analyze_article(self, article_id: UUID) -> ArticleAnalysis:
        article = await self._get_article(article_id)
        if article is None:
            raise ValueError(f"Article not found: {article_id}")

        existing = await self._get_analysis_record(article_id)
        if existing and existing.status == "completed":
            return existing

        record = existing or ArticleAnalysis(
            article_id=article_id,
            status="processing",
            provider="pending",
            model_name="pending",
        )
        if not existing:
            self.session.add(record)
        else:
            record.status = "processing"
            record.error_message = None

        await self.session.flush()

        provider = get_analysis_provider()
        record.provider = provider.name
        record.model_name = provider.model_name

        try:
            result = await provider.analyze(
                AnalysisInput(
                    headline=article.headline,
                    body=article.body,
                    related_tickers=article.related_tickers or [],
                    categories=article.categories or [],
                )
            )
            record.analysis = result.to_dict()
            record.status = "completed"
            record.error_message = None
            RankingService(self.session).score_analysis_record(article, record)
            logger.info("Analysis completed for article %s", article_id)
        except Exception as exc:
            record.status = "failed"
            record.error_message = str(exc)[:2000]
            logger.exception("Analysis failed for article %s", article_id)

        await self.session.flush()
        return record

    async def analyze_missing(self) -> dict[str, int]:
        """Analyze articles that have no completed analysis yet."""
        settings = get_settings()
        limit = settings.ai_batch_size

        subq = (
            select(NewsArticle.id)
            .outerjoin(ArticleAnalysis, NewsArticle.id == ArticleAnalysis.article_id)
            .where(
                or_(
                    ArticleAnalysis.id.is_(None),
                    ArticleAnalysis.status != "completed",
                )
            )
            .order_by(NewsArticle.published_at.desc())
            .limit(limit)
        )
        result = await self.session.execute(subq)
        article_ids = list(result.scalars().all())

        completed = 0
        failed = 0

        for article_id in article_ids:
            record = await self.analyze_article(article_id)
            if record.status == "completed":
                completed += 1
            else:
                failed += 1

        return {
            "analyzed": len(article_ids),
            "completed": completed,
            "failed": failed,
        }

    async def _get_article(self, article_id: UUID) -> NewsArticle | None:
        result = await self.session.execute(
            select(NewsArticle).where(NewsArticle.id == article_id)
        )
        return result.scalar_one_or_none()

    async def _get_analysis_record(self, article_id: UUID) -> ArticleAnalysis | None:
        result = await self.session.execute(
            select(ArticleAnalysis).where(ArticleAnalysis.article_id == article_id)
        )
        return result.scalar_one_or_none()

    @staticmethod
    async def get_with_article(session: AsyncSession, article_id: UUID) -> NewsArticle | None:
        result = await session.execute(
            select(NewsArticle)
            .options(selectinload(NewsArticle.analysis))
            .where(NewsArticle.id == article_id)
        )
        return result.scalar_one_or_none()

    @staticmethod
    async def list_with_analysis(
        session: AsyncSession,
        *,
        limit: int,
        offset: int,
        source: str | None,
    ) -> tuple[list[NewsArticle], int]:
        from sqlalchemy import func

        filters = []
        if source:
            filters.append(NewsArticle.source == source)

        count_query = select(func.count(NewsArticle.id))
        if filters:
            count_query = count_query.where(*filters)
        total = (await session.execute(count_query)).scalar_one()

        query = (
            select(NewsArticle)
            .options(selectinload(NewsArticle.analysis))
            .order_by(NewsArticle.published_at.desc())
        )
        if filters:
            query = query.where(*filters)

        result = await session.execute(query.limit(limit).offset(offset))
        return list(result.scalars().all()), total
