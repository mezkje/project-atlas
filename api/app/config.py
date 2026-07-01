"""Application configuration via environment variables."""

from functools import lru_cache
from typing import Literal

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    # Database
    database_url: str = (
        "postgresql+asyncpg://alphasignal:alphasignal@localhost:5432/alphasignal"
    )

    # News ingestion
    news_provider: Literal["mock", "benzinga"] = "mock"
    news_fetch_interval_minutes: int = 5
    news_fetch_on_startup: bool = True

    # Benzinga (https://api.benzinga.com/api/v2/news)
    benzinga_api_key: str = ""
    benzinga_base_url: str = "https://api.benzinga.com/api/v2"
    benzinga_page_size: int = 50

    # AI analysis
    ai_provider: Literal["mock", "openai"] = "mock"
    ai_model: str = "gpt-4o-mini"
    openai_api_key: str = ""
    ai_enabled: bool = True
    ai_batch_size: int = 20

    # API server
    api_host: str = "0.0.0.0"
    api_port: int = 8000
    cors_origins: str = "http://localhost:3000,http://localhost:3001"

    @property
    def cors_origin_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
