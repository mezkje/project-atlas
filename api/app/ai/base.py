"""Structured analysis output from any AI provider."""

from dataclasses import dataclass, field
from typing import Literal


@dataclass(frozen=True, slots=True)
class ReasonedText:
    answer: str
    reasoning: str


@dataclass(frozen=True, slots=True)
class CompanyImpact:
    ticker: str
    reasoning: str


@dataclass(frozen=True, slots=True)
class SentimentResult:
    sentiment: Literal["bullish", "bearish", "neutral"]
    reasoning: str


@dataclass(frozen=True, slots=True)
class ConfidenceResult:
    level: Literal["low", "medium", "high"]
    reasoning: str


@dataclass(frozen=True, slots=True)
class ArticleAnalysisResult:
    """Ten-question intelligence contract — Sprint 3."""

    what_happened: ReasonedText
    why_it_matters: ReasonedText
    expected_or_unexpected: ReasonedText
    companies_benefit: list[CompanyImpact]
    companies_negatively_affected: list[CompanyImpact]
    overall_sentiment: SentimentResult
    confidence: ConfidenceResult
    biggest_uncertainty: ReasonedText
    monitor_next: ReasonedText
    one_sentence_takeaway: ReasonedText

    def to_dict(self) -> dict:
        return {
            "what_happened": {"answer": self.what_happened.answer, "reasoning": self.what_happened.reasoning},
            "why_it_matters": {"answer": self.why_it_matters.answer, "reasoning": self.why_it_matters.reasoning},
            "expected_or_unexpected": {
                "answer": self.expected_or_unexpected.answer,
                "reasoning": self.expected_or_unexpected.reasoning,
            },
            "companies_benefit": [
                {"ticker": c.ticker, "reasoning": c.reasoning} for c in self.companies_benefit
            ],
            "companies_negatively_affected": [
                {"ticker": c.ticker, "reasoning": c.reasoning} for c in self.companies_negatively_affected
            ],
            "overall_sentiment": {
                "sentiment": self.overall_sentiment.sentiment,
                "reasoning": self.overall_sentiment.reasoning,
            },
            "confidence": {
                "level": self.confidence.level,
                "reasoning": self.confidence.reasoning,
            },
            "biggest_uncertainty": {
                "answer": self.biggest_uncertainty.answer,
                "reasoning": self.biggest_uncertainty.reasoning,
            },
            "monitor_next": {
                "answer": self.monitor_next.answer,
                "reasoning": self.monitor_next.reasoning,
            },
            "one_sentence_takeaway": {
                "answer": self.one_sentence_takeaway.answer,
                "reasoning": self.one_sentence_takeaway.reasoning,
            },
        }


@dataclass(frozen=True, slots=True)
class AnalysisInput:
    headline: str
    body: str | None
    related_tickers: list[str] = field(default_factory=list)
    categories: list[str] = field(default_factory=list)
