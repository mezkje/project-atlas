"""Health check response schema."""

from pydantic import BaseModel


class HealthResponse(BaseModel):
    status: str
    database: str
    news_provider: str
    ai_provider: str
    ai_enabled: bool
    version: str = "0.1.0"
