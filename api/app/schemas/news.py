"""Pydantic schemas for news API."""

from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict

from app.models.news_article import NewsArticle
from app.schemas.analysis import (
    AnalysisContentSchema,
    ArticleAnalysisResponse,
    ImportanceFactorsSchema,
)


class NewsArticleResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    external_id: str
    source: str
    headline: str
    body: str | None
    url: str | None
    published_at: datetime
    received_at: datetime
    related_tickers: list[str]
    categories: list[str]
    analysis: ArticleAnalysisResponse | None = None


class NewsArticleListResponse(BaseModel):
    items: list[NewsArticleResponse]
    total: int
    limit: int
    offset: int


class TopEventsResponse(BaseModel):
    items: list[NewsArticleResponse]
    limit: int
    ranked_by: str = "importance_score"


def article_to_response(article: NewsArticle) -> NewsArticleResponse:
    analysis_resp: ArticleAnalysisResponse | None = None
    if article.analysis is not None:
        record = article.analysis
        content = None
        if record.analysis:
            content = AnalysisContentSchema.model_validate(record.analysis)
        factors = None
        if record.importance_factors:
            factors = ImportanceFactorsSchema.model_validate(record.importance_factors)
        analysis_resp = ArticleAnalysisResponse(
            id=record.id,
            article_id=record.article_id,
            status=record.status,
            provider=record.provider,
            model_name=record.model_name,
            analysis=content,
            importance_score=record.importance_score,
            importance_factors=factors,
            error_message=record.error_message,
            created_at=record.created_at,
            updated_at=record.updated_at,
        )

    return NewsArticleResponse(
        id=article.id,
        external_id=article.external_id,
        source=article.source,
        headline=article.headline,
        body=article.body,
        url=article.url,
        published_at=article.published_at,
        received_at=article.received_at,
        related_tickers=article.related_tickers or [],
        categories=article.categories or [],
        analysis=analysis_resp,
    )
