"""Normalized article from any news provider before persistence."""

from dataclasses import dataclass, field
from datetime import datetime


@dataclass(frozen=True, slots=True)
class ProviderArticle:
    """Provider-agnostic news article. Maps 1:1 to DB columns (except id/received_at)."""

    external_id: str
    source: str
    headline: str
    body: str | None
    url: str | None
    published_at: datetime
    related_tickers: list[str] = field(default_factory=list)
    categories: list[str] = field(default_factory=list)
    raw_json: dict = field(default_factory=dict)
