"""News REST endpoints."""

from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.schemas.news import (
    NewsArticleListResponse,
    NewsArticleResponse,
    TopEventsResponse,
    article_to_response,
)
from app.services.news_service import NewsService
from app.services.ranking_service import RankingService

router = APIRouter(prefix="/news", tags=["news"])


@router.get("", response_model=NewsArticleListResponse)
async def list_news(
    limit: int = Query(default=50, ge=1, le=200),
    offset: int = Query(default=0, ge=0),
    source: str | None = Query(default=None, description="Filter by provider source"),
    db: AsyncSession = Depends(get_db),
) -> NewsArticleListResponse:
    service = NewsService(db)
    articles, total = await service.list_articles(
        limit=limit,
        offset=offset,
        source=source,
    )

    return NewsArticleListResponse(
        items=[article_to_response(a) for a in articles],
        total=total,
        limit=limit,
        offset=offset,
    )


@router.get("/top-events", response_model=TopEventsResponse)
async def top_events(
    limit: int = Query(default=5, ge=1, le=20),
    db: AsyncSession = Depends(get_db),
) -> TopEventsResponse:
    """Today's highest-importance market events, ranked by significance — not recency."""
    service = RankingService(db)
    articles = await service.get_top_events(limit=limit)

    return TopEventsResponse(
        items=[article_to_response(a) for a in articles],
        limit=limit,
    )


@router.get("/{article_id}", response_model=NewsArticleResponse)
async def get_news(
    article_id: UUID,
    db: AsyncSession = Depends(get_db),
) -> NewsArticleResponse:
    service = NewsService(db)
    article = await service.get_by_id(article_id)

    if article is None:
        raise HTTPException(status_code=404, detail="Article not found")

    return article_to_response(article)
