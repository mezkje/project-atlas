"""Parse raw LLM JSON dict into ArticleAnalysisResult."""

from app.ai.base import (
    ArticleAnalysisResult,
    CompanyImpact,
    ConfidenceResult,
    ReasonedText,
    SentimentResult,
)


def parse_analysis_dict(data: dict) -> ArticleAnalysisResult:
    def reasoned(key: str) -> ReasonedText:
        block = data[key]
        return ReasonedText(answer=block["answer"], reasoning=block["reasoning"])

    def companies(key: str) -> list[CompanyImpact]:
        return [
            CompanyImpact(ticker=item["ticker"], reasoning=item["reasoning"])
            for item in data.get(key, [])
        ]

    sentiment = data["overall_sentiment"]
    confidence = data["confidence"]

    return ArticleAnalysisResult(
        what_happened=reasoned("what_happened"),
        why_it_matters=reasoned("why_it_matters"),
        expected_or_unexpected=reasoned("expected_or_unexpected"),
        companies_benefit=companies("companies_benefit"),
        companies_negatively_affected=companies("companies_negatively_affected"),
        overall_sentiment=SentimentResult(
            sentiment=sentiment["sentiment"],
            reasoning=sentiment["reasoning"],
        ),
        confidence=ConfidenceResult(
            level=confidence["level"],
            reasoning=confidence["reasoning"],
        ),
        biggest_uncertainty=reasoned("biggest_uncertainty"),
        monitor_next=reasoned("monitor_next"),
        one_sentence_takeaway=reasoned("one_sentence_takeaway"),
    )
