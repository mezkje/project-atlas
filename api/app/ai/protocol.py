"""AI analysis provider interface."""

from abc import ABC, abstractmethod

from app.ai.base import AnalysisInput, ArticleAnalysisResult


class AnalysisProvider(ABC):
    """Contract for LLM backends. Swap OpenAI → Claude without changing services."""

    @property
    @abstractmethod
    def name(self) -> str:
        """Provider identifier stored with each analysis record."""

    @property
    @abstractmethod
    def model_name(self) -> str:
        """Specific model version used for this analysis."""

    @abstractmethod
    async def analyze(self, article: AnalysisInput) -> ArticleAnalysisResult:
        """Generate structured intelligence for a news article."""
