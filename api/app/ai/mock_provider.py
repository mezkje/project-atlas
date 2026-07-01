"""High-quality mock analysis for local development without API keys."""

from app.ai.base import (
    AnalysisInput,
    ArticleAnalysisResult,
    CompanyImpact,
    ConfidenceResult,
    ReasonedText,
    SentimentResult,
)
from app.ai.protocol import AnalysisProvider


class MockAnalysisProvider(AnalysisProvider):
    """
    Produces thoughtful sample analyses grounded in article metadata.
    Useful for UX validation when OpenAI is unavailable.
    """

    @property
    def name(self) -> str:
        return "mock"

    @property
    def model_name(self) -> str:
        return "mock-analyst-v1"

    async def analyze(self, article: AnalysisInput) -> ArticleAnalysisResult:
        tickers = article.related_tickers or ["SPY"]
        primary = tickers[0]
        secondary = tickers[1:] if len(tickers) > 1 else []

        headline_lower = article.headline.lower()
        is_macro = any(
            w in headline_lower for w in ["fed", "rate", "cpi", "inflation", "jobs"]
        )
        is_earnings = "earn" in headline_lower or "beat" in headline_lower
        is_geopolitical = any(w in headline_lower for w in ["oil", "war", "sanction", "shipping"])

        if is_macro:
            return self._macro_analysis(article, tickers)
        if is_earnings:
            return self._earnings_analysis(article, primary, secondary)
        if is_geopolitical:
            return self._geopolitical_analysis(article, tickers)

        return self._generic_analysis(article, primary, secondary)

    def _macro_analysis(self, article: AnalysisInput, tickers: list[str]) -> ArticleAnalysisResult:
        return ArticleAnalysisResult(
            what_happened=ReasonedText(
                answer="The Federal Reserve held rates steady while signaling a potential policy shift.",
                reasoning="The headline indicates no immediate rate change but forward guidance shifted, which markets typically parse separately from the decision itself.",
            ),
            why_it_matters=ReasonedText(
                answer="Rate expectations drive valuations across equities, bonds, and the dollar.",
                reasoning="A dovish pivot lowers discount rates for growth stocks and pressures long-duration bonds — this reprices the entire cross-asset complex within hours.",
            ),
            expected_or_unexpected=ReasonedText(
                answer="Partially expected",
                reasoning="A hold was consensus, but the timing and clarity of cut signals may have differed from what futures were pricing into the front end.",
            ),
            companies_benefit=[
                CompanyImpact(t, f"Lower rate expectations typically support {t} as a rate-sensitive exposure.")
                for t in tickers[:3]
                if t in ("XLF", "SPY", "QQQ", "XLK")
            ]
            or [CompanyImpact("XLF", "Banks often rally on clearer rate path as net interest margin fears fade.")],
            companies_negatively_affected=[
                CompanyImpact("TLT", "Long-duration Treasuries face headwinds when rate-cut timing accelerates."),
                CompanyImpact("GLD", "Gold can soften when real yields rise on a less-hawkish-but-not-dovish read."),
            ],
            overall_sentiment=SentimentResult(
                sentiment="bullish",
                reasoning="Dovish guidance tends to lift risk assets near-term, though magnitude depends on how much was already priced.",
            ),
            confidence=ConfidenceResult(
                level="medium",
                reasoning="Fed communications are explicit, but market reaction hinges on positioning and upcoming data releases.",
            ),
            biggest_uncertainty=ReasonedText(
                answer="Whether the Fed follows through on cuts if inflation reaccelerates.",
                reasoning="Forward guidance is conditional — labor and CPI prints in the next 6 weeks could override today's signal.",
            ),
            monitor_next=ReasonedText(
                answer="Fed speaker commentary, dot plot revisions, and the next CPI release.",
                reasoning="Markets will look for confirmation that today's tone represents a durable shift, not a one-meeting head fake.",
            ),
            one_sentence_takeaway=ReasonedText(
                answer="Dovish Fed signaling supports risk-on positioning, but confirmation from data is still required.",
                reasoning="This is the highest-signal takeaway for swing traders sizing exposure into the next macro prints.",
            ),
        )

    def _earnings_analysis(
        self, article: AnalysisInput, primary: str, secondary: list[str]
    ) -> ArticleAnalysisResult:
        return ArticleAnalysisResult(
            what_happened=ReasonedText(
                answer=f"{primary} reported quarterly results that exceeded consensus estimates.",
                reasoning="The headline references a beat, implying revenue or EPS surprised to the upside versus street expectations.",
            ),
            why_it_matters=ReasonedText(
                answer="Earnings revisions are a primary driver of near-term price action for the stock and its peer group.",
                reasoning="A beat often triggers estimate upgrades, multiple expansion, and sector read-through for competitors and suppliers.",
            ),
            expected_or_unexpected=ReasonedText(
                answer="Unexpected",
                reasoning="Beats move stocks most when consensus was conservative — the magnitude of surprise matters more than direction alone.",
            ),
            companies_benefit=[CompanyImpact(primary, "Direct beneficiary of positive earnings surprise and potential guidance raise.")]
            + [
                CompanyImpact(t, f"Peer read-through: strong results at {primary} can lift sector sentiment for {t}.")
                for t in secondary[:2]
            ],
            companies_negatively_affected=[
                CompanyImpact(
                    t,
                    f"Lagging competitor may face relative pressure if {primary} is gaining share.",
                )
                for t in secondary[2:3]
            ]
            or [CompanyImpact("IWM", "Small-cap laggards may underperform on megacap strength if flows rotate to winners.")],
            overall_sentiment=SentimentResult(
                sentiment="bullish",
                reasoning="Earnings beats with strong forward commentary typically support the stock and sector over 1–5 trading days.",
            ),
            confidence=ConfidenceResult(
                level="high",
                reasoning="Earnings are hard data — less ambiguity than macro or geopolitical stories.",
            ),
            biggest_uncertainty=ReasonedText(
                answer="Whether guidance confirms the beat is sustainable or driven by one-time factors.",
                reasoning="Markets often fade initial pops when management cites non-recurring tailwinds on the conference call.",
            ),
            monitor_next=ReasonedText(
                answer="Conference call tone, full-year guidance, and peer earnings over the next 2 weeks.",
                reasoning="Sector confirmation determines if this is a single-stock move or a thematic re-rating.",
            ),
            one_sentence_takeaway=ReasonedText(
                answer=f"{primary} earnings beat is a positive near-term catalyst — watch guidance for durability.",
                reasoning="Traders should size positions around whether the surprise changes the forward estimate path.",
            ),
        )

    def _geopolitical_analysis(self, article: AnalysisInput, tickers: list[str]) -> ArticleAnalysisResult:
        return ArticleAnalysisResult(
            what_happened=ReasonedText(
                answer="Geopolitical tensions are affecting commodity supply expectations.",
                reasoning="The headline references disruption risk, which oil and energy markets price instantaneously.",
            ),
            why_it_matters=ReasonedText(
                answer="Energy shocks propagate to inflation expectations, transport costs, and risk appetite.",
                reasoning="Oil spikes can pressure margins for industrials and consumers while boosting energy sector earnings.",
            ),
            expected_or_unexpected=ReasonedText(
                answer="Unexpected",
                reasoning="Supply disruptions are inherently unpredictable — markets often reprice violently on headline risk.",
            ),
            companies_benefit=[
                CompanyImpact("XLE", "Energy producers benefit from higher crude prices and risk premium."),
                CompanyImpact("CVX", "Integrated oils see immediate revenue uplift from commodity move."),
            ],
            companies_negatively_affected=[
                CompanyImpact("JETS", "Airlines face margin compression from higher fuel costs."),
                CompanyImpact("SPY", "Broad equity risk premium may rise on uncertainty."),
            ],
            overall_sentiment=SentimentResult(
                sentiment="bearish",
                reasoning="Geopolitical supply shocks are net negative for broad equities despite sector winners.",
            ),
            confidence=ConfidenceResult(
                level="low",
                reasoning="Headline-driven geopolitical trades reverse quickly when diplomatic or supply developments emerge.",
            ),
            biggest_uncertainty=ReasonedText(
                answer="Duration and severity of the supply disruption.",
                reasoning="Markets frequently overreact to initial headlines — de-escalation can unwind moves within days.",
            ),
            monitor_next=ReasonedText(
                answer="Official statements, strategic reserve responses, and crude inventory data.",
                reasoning="These confirm whether price action reflects a sustained supply shift or temporary fear premium.",
            ),
            one_sentence_takeaway=ReasonedText(
                answer="Energy winners emerge, but broad market risk rises until disruption scope is clearer.",
                reasoning="Pairs trades (long XLE / short SPY) are common, but conviction should stay low until facts firm up.",
            ),
        )

    def _generic_analysis(
        self, article: AnalysisInput, primary: str, secondary: list[str]
    ) -> ArticleAnalysisResult:
        return ArticleAnalysisResult(
            what_happened=ReasonedText(
                answer=article.headline,
                reasoning="This is the core event described in the source article — traders start here before assessing impact.",
            ),
            why_it_matters=ReasonedText(
                answer=f"The story directly affects {primary} and related market segments.",
                reasoning="When a major ticker is in focus, liquidity concentrates in that name and its closest peers/ETFs.",
            ),
            expected_or_unexpected=ReasonedText(
                answer="Partially expected",
                reasoning="Without stronger surprise language in the headline, markets may have partially discounted this development.",
            ),
            companies_benefit=[CompanyImpact(primary, "Primary name referenced in coverage — first-order beneficiary or victim of narrative.")],
            companies_negatively_affected=[
                CompanyImpact(t, "May face headwinds if capital rotates toward the primary name.")
                for t in secondary[:1]
            ]
            or [CompanyImpact("SPY", "Broad index may see volatility if this shifts sector leadership.")],
            overall_sentiment=SentimentResult(
                sentiment="neutral",
                reasoning="Insufficient detail in available text to lean bullish or bearish with conviction.",
            ),
            confidence=ConfidenceResult(
                level="medium",
                reasoning="Analysis is grounded in headline context but full article body may add nuance.",
            ),
            biggest_uncertainty=ReasonedText(
                answer="Market's initial reaction may over- or under-shoot until follow-up reporting arrives.",
                reasoning="First headlines rarely capture full context — details emerge over subsequent hours.",
            ),
            monitor_next=ReasonedText(
                answer=f"Price action in {primary} and follow-up wire stories.",
                reasoning="Confirmation from price and additional reporting separates signal from noise.",
            ),
            one_sentence_takeaway=ReasonedText(
                answer=f"Watch {primary} for follow-through — early headlines need confirmation before sizing risk.",
                reasoning="The safest morning-brief takeaway when details are still developing.",
            ),
        )
