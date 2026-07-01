"""JSON schema for OpenAI structured outputs — mirrors ArticleAnalysisResult."""

ANALYSIS_JSON_SCHEMA = {
    "type": "object",
    "properties": {
        "what_happened": {
            "type": "object",
            "properties": {
                "answer": {"type": "string"},
                "reasoning": {"type": "string"},
            },
            "required": ["answer", "reasoning"],
            "additionalProperties": False,
        },
        "why_it_matters": {
            "type": "object",
            "properties": {
                "answer": {"type": "string"},
                "reasoning": {"type": "string"},
            },
            "required": ["answer", "reasoning"],
            "additionalProperties": False,
        },
        "expected_or_unexpected": {
            "type": "object",
            "properties": {
                "answer": {"type": "string", "enum": ["Expected", "Unexpected", "Partially expected"]},
                "reasoning": {"type": "string"},
            },
            "required": ["answer", "reasoning"],
            "additionalProperties": False,
        },
        "companies_benefit": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "ticker": {"type": "string"},
                    "reasoning": {"type": "string"},
                },
                "required": ["ticker", "reasoning"],
                "additionalProperties": False,
            },
        },
        "companies_negatively_affected": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "ticker": {"type": "string"},
                    "reasoning": {"type": "string"},
                },
                "required": ["ticker", "reasoning"],
                "additionalProperties": False,
            },
        },
        "overall_sentiment": {
            "type": "object",
            "properties": {
                "sentiment": {"type": "string", "enum": ["bullish", "bearish", "neutral"]},
                "reasoning": {"type": "string"},
            },
            "required": ["sentiment", "reasoning"],
            "additionalProperties": False,
        },
        "confidence": {
            "type": "object",
            "properties": {
                "level": {"type": "string", "enum": ["low", "medium", "high"]},
                "reasoning": {"type": "string"},
            },
            "required": ["level", "reasoning"],
            "additionalProperties": False,
        },
        "biggest_uncertainty": {
            "type": "object",
            "properties": {
                "answer": {"type": "string"},
                "reasoning": {"type": "string"},
            },
            "required": ["answer", "reasoning"],
            "additionalProperties": False,
        },
        "monitor_next": {
            "type": "object",
            "properties": {
                "answer": {"type": "string"},
                "reasoning": {"type": "string"},
            },
            "required": ["answer", "reasoning"],
            "additionalProperties": False,
        },
        "one_sentence_takeaway": {
            "type": "object",
            "properties": {
                "answer": {"type": "string"},
                "reasoning": {"type": "string"},
            },
            "required": ["answer", "reasoning"],
            "additionalProperties": False,
        },
    },
    "required": [
        "what_happened",
        "why_it_matters",
        "expected_or_unexpected",
        "companies_benefit",
        "companies_negatively_affected",
        "overall_sentiment",
        "confidence",
        "biggest_uncertainty",
        "monitor_next",
        "one_sentence_takeaway",
    ],
    "additionalProperties": False,
}
