"""AI analysis provider factory."""

from app.ai.mock_provider import MockAnalysisProvider
from app.ai.openai_provider import OpenAIAnalysisProvider
from app.ai.protocol import AnalysisProvider
from app.config import get_settings


def get_analysis_provider() -> AnalysisProvider:
    """
    Return the configured AI provider.

    Set AI_PROVIDER=mock|openai in api/.env.
    """
    settings = get_settings()

    if settings.ai_provider == "openai":
        return OpenAIAnalysisProvider()

    return MockAnalysisProvider()
