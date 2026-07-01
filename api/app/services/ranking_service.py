"""Rank articles by importance and fetch top market events."""

import logging
from datetime import datetime, time, timezone

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.models.article_analysis import ArticleAnalysis
from app.models.news_article import NewsArticle
from app.services.importance_scorer import score_importance

logger = logging.getLogger(__name__)


class RankingService:
    def __init__(self, session: AsyncSession):
        self.session = session

    def score_analysis_record(
        self,
        article: NewsArticle,
        record: ArticleAnalysis,
    ) -> None:
        """Compute and persist importance score for a completed analysis."""
        if record.status != "completed" or not record.analysis:
            return

        result = score_importance(
            analysis=record.analysis,
            related_tickers=article.related_tickers or [],
            categories=article.categories or [],
            headline=article.headline,
        )
        record.importance_score = result.score
        record.importance_factors = result.factors.to_dict()
        logger.info(
            "Importance score %d for article %s (scope=%s)",
            result.score,
            article.id,
            result.factors.event_scope,
        )

    async def score_missing(self, limit: int = 50) -> int:
        """Score completed analyses that lack an importance score."""
        query = (
            select(NewsArticle, ArticleAnalysis)
            .join(ArticleAnalysis, NewsArticle.id == ArticleAnalysis.article_id)
            .where(
                ArticleAnalysis.status == "completed",
                ArticleAnalysis.importance_score.is_(None),
            )
            .order_by(NewsArticle.published_at.desc())
            .limit(limit)
        )
        result = await self.session.execute(query)
        rows = result.all()

        for article, record in rows:
            self.score_analysis_record(article, record)

        return len(rows)

    async def get_top_events(
        self,
        *,
        limit: int = 5,
        day: datetime | None = None,
    ) -> list[NewsArticle]:
        """
        Return today's highest-importance events (UTC calendar day).

        Falls back to last 24 hours if fewer than `limit` events exist today.
        """
        now = day or datetime.now(timezone.utc)
        start_of_day = datetime.combine(now.date(), time.min, tzinfo=timezone.utc)
        end_of_day = datetime.combine(now.date(), time.max, tzinfo=timezone.utc)

        articles = await self._fetch_ranked(
            start=start_of_day,
            end=end_of_day,
            limit=limit,
        )

        if len(articles) < limit:
            from datetime import timedelta

            fallback_start = now - timedelta(hours=24)
            articles = await self._fetch_ranked(
                start=fallback_start,
                end=now,
                limit=limit,
            )

        return articles

    async def _fetch_ranked(
        self,
        *,
        start: datetime,
        end: datetime,
        limit: int,
    ) -> list[NewsArticle]:
        query = (
            select(NewsArticle)
            .join(ArticleAnalysis, NewsArticle.id == ArticleAnalysis.article_id)
            .options(selectinload(NewsArticle.analysis))
            .where(
                ArticleAnalysis.status == "completed",
                ArticleAnalysis.importance_score.isnot(None),
                NewsArticle.published_at >= start,
                NewsArticle.published_at <= end,
            )
            .order_by(
                ArticleAnalysis.importance_score.desc(),
                NewsArticle.published_at.desc(),
            )
            .limit(limit)
        )
        result = await self.session.execute(query)
        return list(result.scalars().unique().all())
