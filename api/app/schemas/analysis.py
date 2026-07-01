"""Pydantic schemas for article analysis API."""

from datetime import datetime
from typing import Literal
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class ReasonedTextSchema(BaseModel):
    answer: str
    reasoning: str


class CompanyImpactSchema(BaseModel):
    ticker: str
    reasoning: str


class SentimentSchema(BaseModel):
    sentiment: Literal["bullish", "bearish", "neutral"]
    reasoning: str


class ConfidenceSchema(BaseModel):
    level: Literal["low", "medium", "high"]
    reasoning: str


class ImportanceFactorsSchema(BaseModel):
    affected_companies: list[str]
    sectors_affected: list[str]
    etfs_affected: list[str]
    event_scope: Literal["macro", "sector", "company"]
    impact_duration: Literal["short", "medium", "long"]
    confidence_level: Literal["low", "medium", "high"]
    companies_score: float
    market_cap_score: float
    sectors_score: float
    etfs_score: float
    scope_score: float
    confidence_score: float
    duration_score: float
    composite_score: float


class AnalysisContentSchema(BaseModel):
    what_happened: ReasonedTextSchema
    why_it_matters: ReasonedTextSchema
    expected_or_unexpected: ReasonedTextSchema
    companies_benefit: list[CompanyImpactSchema]
    companies_negatively_affected: list[CompanyImpactSchema]
    overall_sentiment: SentimentSchema
    confidence: ConfidenceSchema
    biggest_uncertainty: ReasonedTextSchema
    monitor_next: ReasonedTextSchema
    one_sentence_takeaway: ReasonedTextSchema


class ArticleAnalysisResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    article_id: UUID
    status: Literal["pending", "processing", "completed", "failed"]
    provider: str
    model_name: str
    analysis: AnalysisContentSchema | None = None
    importance_score: int | None = None
    importance_factors: ImportanceFactorsSchema | None = None
    error_message: str | None = None
    created_at: datetime
    updated_at: datetime
