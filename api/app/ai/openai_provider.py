"""OpenAI structured analysis provider."""

import json
import logging

from openai import AsyncOpenAI

from app.ai.base import AnalysisInput, ArticleAnalysisResult
from app.ai.parser import parse_analysis_dict
from app.ai.prompts import SYSTEM_PROMPT, USER_PROMPT_TEMPLATE
from app.ai.protocol import AnalysisProvider
from app.ai.schema import ANALYSIS_JSON_SCHEMA
from app.config import get_settings

logger = logging.getLogger(__name__)


class OpenAIAnalysisProvider(AnalysisProvider):
    def __init__(self) -> None:
        settings = get_settings()
        if not settings.openai_api_key:
            raise ValueError(
                "OPENAI_API_KEY is required when AI_PROVIDER=openai. "
                "Set the key in api/.env or use AI_PROVIDER=mock."
            )
        self._client = AsyncOpenAI(api_key=settings.openai_api_key)
        self._model = settings.ai_model

    @property
    def name(self) -> str:
        return "openai"

    @property
    def model_name(self) -> str:
        return self._model

    async def analyze(self, article: AnalysisInput) -> ArticleAnalysisResult:
        user_prompt = USER_PROMPT_TEMPLATE.format(
            headline=article.headline,
            body=article.body or "(No body text provided)",
            tickers=", ".join(article.related_tickers) or "None listed",
            categories=", ".join(article.categories) or "None listed",
        )

        response = await self._client.chat.completions.create(
            model=self._model,
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": user_prompt},
            ],
            response_format={
                "type": "json_schema",
                "json_schema": {
                    "name": "article_analysis",
                    "strict": True,
                    "schema": ANALYSIS_JSON_SCHEMA,
                },
            },
            temperature=0.3,
        )

        content = response.choices[0].message.content
        if not content:
            raise ValueError("OpenAI returned empty analysis")

        data = json.loads(content)
        return parse_analysis_dict(data)
