import { Badge } from "@/components/ui/badge";
import { Chip } from "@/components/ui/chip";
import { Caption, MicroLabel } from "@/components/ui/typography";
import type { ArticleAnalysis, AnalysisContent } from "@/lib/api/news";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  ArrowRight,
  Brain,
  Eye,
  HelpCircle,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import type { ComponentType } from "react";

type Props = {
  analysis: ArticleAnalysis;
  compact?: boolean;
};

const sentimentVariant = {
  bullish: "bull",
  bearish: "bear",
  neutral: "neutral",
} as const;

const confidenceLabel = {
  low: "Low confidence",
  medium: "Medium confidence",
  high: "High confidence",
} as const;

function InsightCard({
  label,
  answer,
  reasoning,
  icon: Icon,
}: {
  label: string;
  answer: string;
  reasoning: string;
  icon?: ComponentType<{ className?: string }>;
}) {
  return (
    <div className="rounded-lg border border-border-subtle bg-bg-surface-2/60 p-4">
      <div className="mb-2 flex items-center gap-2">
        {Icon ? <Icon className="size-3.5 text-text-muted" aria-hidden /> : null}
        <MicroLabel>{label}</MicroLabel>
      </div>
      <p className="text-sm font-medium leading-snug text-text-primary">{answer}</p>
      <p className="mt-2 text-xs leading-relaxed text-text-muted">{reasoning}</p>
    </div>
  );
}

function TickerList({
  title,
  items,
  variant,
}: {
  title: string;
  items: AnalysisContent["companies_benefit"];
  variant: "benefit" | "risk";
}) {
  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-border-subtle bg-bg-surface-2/40 p-4">
        <MicroLabel className="mb-2 block">{title}</MicroLabel>
        <Caption>No clear names identified</Caption>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border-subtle bg-bg-surface-2/60 p-4">
      <MicroLabel className="mb-3 block">{title}</MicroLabel>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.ticker}>
            <div className="flex items-center gap-2">
              <Chip
                interactive={false}
                className={cn(
                  variant === "benefit"
                    ? "border-semantic-bull/20 text-semantic-bull"
                    : "border-semantic-bear/20 text-semantic-bear",
                )}
              >
                {item.ticker}
              </Chip>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-text-muted">{item.reasoning}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AnalysisContentPanel({ content, compact }: { content: AnalysisContent; compact?: boolean }) {
  const sentiment = content.overall_sentiment.sentiment;
  const confidence = content.confidence.level;

  return (
    <div className="space-y-3">
      {/* Hero takeaway */}
      <div className="rounded-lg border border-accent-primary/20 bg-accent-primary-subtle px-4 py-3">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <Badge variant="accent" className="gap-1">
            <Sparkles className="size-3" aria-hidden />
            AI Analysis
          </Badge>
          <Badge variant={sentimentVariant[sentiment]}>
            {sentiment === "bullish" ? (
              <TrendingUp className="mr-1 size-3" aria-hidden />
            ) : sentiment === "bearish" ? (
              <TrendingDown className="mr-1 size-3" aria-hidden />
            ) : null}
            {sentiment.charAt(0).toUpperCase() + sentiment.slice(1)}
          </Badge>
          <Badge
            variant={
              confidence === "high" ? "bull" : confidence === "medium" ? "neutral" : "default"
            }
          >
            {confidenceLabel[confidence]}
          </Badge>
        </div>
        <p className="text-sm font-semibold leading-snug text-text-primary">
          {content.one_sentence_takeaway.answer}
        </p>
        {!compact ? (
          <p className="mt-1.5 text-xs leading-relaxed text-text-muted">
            {content.one_sentence_takeaway.reasoning}
          </p>
        ) : null}
      </div>

      {/* Core insights */}
      <div className={cn("grid gap-3", compact ? "grid-cols-1" : "sm:grid-cols-2")}>
        <InsightCard
          label="What happened"
          answer={content.what_happened.answer}
          reasoning={content.what_happened.reasoning}
          icon={Brain}
        />
        <InsightCard
          label="Why it matters"
          answer={content.why_it_matters.answer}
          reasoning={content.why_it_matters.reasoning}
        />
        <InsightCard
          label="Expected or unexpected"
          answer={content.expected_or_unexpected.answer}
          reasoning={content.expected_or_unexpected.reasoning}
          icon={HelpCircle}
        />
        <div className="rounded-lg border border-border-subtle bg-bg-surface-2/60 p-4">
          <MicroLabel className="mb-2 block">Sentiment reasoning</MicroLabel>
          <p className="text-sm leading-snug text-text-primary">
            {content.overall_sentiment.reasoning}
          </p>
          <MicroLabel className="mb-2 mt-3 block">Confidence reasoning</MicroLabel>
          <p className="text-xs leading-relaxed text-text-muted">{content.confidence.reasoning}</p>
        </div>
      </div>

      {/* Company impacts */}
      <div className="grid gap-3 sm:grid-cols-2">
        <TickerList title="Companies that benefit" items={content.companies_benefit} variant="benefit" />
        <TickerList
          title="Companies negatively affected"
          items={content.companies_negatively_affected}
          variant="risk"
        />
      </div>

      {/* Risk & monitor */}
      <div className="grid gap-3 sm:grid-cols-2">
        <InsightCard
          label="Biggest uncertainty"
          answer={content.biggest_uncertainty.answer}
          reasoning={content.biggest_uncertainty.reasoning}
          icon={AlertTriangle}
        />
        <InsightCard
          label="What to monitor next"
          answer={content.monitor_next.answer}
          reasoning={content.monitor_next.reasoning}
          icon={Eye}
        />
      </div>
    </div>
  );
}

export function AnalysisPanel({ analysis, compact = false }: Props) {
  if (analysis.status === "failed") {
    return (
      <div className="mt-4 rounded-lg border border-semantic-bear/20 bg-semantic-bear-muted/30 px-4 py-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="size-4 text-semantic-bear" aria-hidden />
          <MicroLabel>Analysis failed</MicroLabel>
        </div>
        <p className="mt-2 text-sm text-text-secondary">
          {analysis.error_message ?? "The AI provider could not analyze this article."}
        </p>
      </div>
    );
  }

  if (analysis.status === "processing" || analysis.status === "pending") {
    return (
      <div className="mt-4 rounded-lg border border-border-subtle bg-bg-surface-2/40 px-4 py-3">
        <div className="flex items-center gap-2 text-text-muted">
          <Brain className="size-4 animate-pulse" aria-hidden />
          <Caption>Analyzing article…</Caption>
        </div>
      </div>
    );
  }

  if (!analysis.analysis) {
    return null;
  }

  return (
    <div className="mt-4 border-t border-border-subtle pt-4">
      <AnalysisContentPanel content={analysis.analysis} compact={compact} />
      {!compact ? (
        <Caption className="mt-3 flex items-center gap-1">
          <ArrowRight className="size-3" aria-hidden />
          {analysis.provider} · {analysis.model_name}
        </Caption>
      ) : null}
    </div>
  );
}
