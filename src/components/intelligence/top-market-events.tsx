import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Caption, MicroLabel } from "@/components/ui/typography";
import type { NewsArticle } from "@/lib/api/news";
import { cn } from "@/lib/utils";
import { Flame, TrendingDown, TrendingUp } from "lucide-react";
import Link from "next/link";

type Props = {
  events: NewsArticle[];
};

function importanceTone(score: number) {
  if (score >= 8) return "critical";
  if (score >= 6) return "high";
  if (score >= 4) return "medium";
  return "low";
}

const toneStyles = {
  critical: "border-importance-critical/30 bg-importance-critical/5 text-importance-critical",
  high: "border-importance-high/30 bg-importance-high/5 text-importance-high",
  medium: "border-importance-medium/30 bg-importance-medium/5 text-importance-medium",
  low: "border-border-default bg-bg-surface-2 text-text-muted",
};

function ImportanceBadge({ score }: { score: number }) {
  const tone = importanceTone(score);
  return (
    <div
      className={cn(
        "flex size-12 shrink-0 flex-col items-center justify-center rounded-lg border",
        toneStyles[tone],
      )}
      aria-label={`Importance score ${score} out of 10`}
    >
      <span className="text-lg font-bold leading-none tabular-nums">{score}</span>
      <span className="mt-0.5 text-[9px] font-medium uppercase tracking-wider opacity-80">
        / 10
      </span>
    </div>
  );
}

function affectedCompanies(article: NewsArticle): string[] {
  const analysis = article.analysis?.analysis;
  if (!analysis) return article.related_tickers.slice(0, 6);

  const seen = new Set<string>();
  const result: string[] = [];

  for (const ticker of [
    ...article.related_tickers,
    ...analysis.companies_benefit.map((c) => c.ticker),
    ...analysis.companies_negatively_affected.map((c) => c.ticker),
  ]) {
    const symbol = ticker.toUpperCase();
    if (!seen.has(symbol)) {
      seen.add(symbol);
      result.push(symbol);
    }
  }

  return result.slice(0, 6);
}

function TopEventCard({ article, rank }: { article: NewsArticle; rank: number }) {
  const analysis = article.analysis?.analysis;
  const score = article.analysis?.importance_score ?? 0;
  const sentiment = analysis?.overall_sentiment.sentiment;
  const confidence = analysis?.confidence.level;
  const takeaway = analysis?.one_sentence_takeaway.answer;
  const companies = affectedCompanies(article);

  const sentimentVariant =
    sentiment === "bullish" ? "bull" : sentiment === "bearish" ? "bear" : "neutral";

  return (
    <Card padding="md" variant="default" className="relative overflow-hidden">
      <div className="absolute inset-y-0 left-0 w-0.5 bg-accent-primary/40" aria-hidden />

      <div className="flex gap-4">
        <ImportanceBadge score={score} />

        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <MicroLabel className="normal-case tracking-normal text-text-muted">
              #{rank}
            </MicroLabel>
            {sentiment ? (
              <Badge variant={sentimentVariant}>
                {sentiment === "bullish" ? (
                  <TrendingUp className="mr-1 size-3" aria-hidden />
                ) : sentiment === "bearish" ? (
                  <TrendingDown className="mr-1 size-3" aria-hidden />
                ) : null}
                {sentiment.charAt(0).toUpperCase() + sentiment.slice(1)}
              </Badge>
            ) : null}
            {confidence ? (
              <Badge variant="default">
                {confidence.charAt(0).toUpperCase() + confidence.slice(1)} confidence
              </Badge>
            ) : null}
          </div>

          <h3 className="text-sm font-semibold leading-snug text-text-primary">
            <Link href={`/app/news/${article.id}`} className="hover:text-accent-primary">
              {article.headline}
            </Link>
          </h3>

          {takeaway ? (
            <p className="mt-2 text-sm leading-snug text-text-secondary">{takeaway}</p>
          ) : null}

          {companies.length > 0 ? (
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <MicroLabel className="mr-0.5 normal-case tracking-normal">Affected</MicroLabel>
              {companies.map((ticker) => (
                <Chip key={ticker} interactive={false} size="sm">
                  {ticker}
                </Chip>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </Card>
  );
}

export function TopMarketEvents({ events }: Props) {
  if (events.length === 0) {
    return null;
  }

  return (
    <section className="mb-8">
      <div className="mb-4 flex items-center gap-2">
        <Flame className="size-4 text-importance-high" aria-hidden />
        <h2 className="text-sm font-semibold tracking-[-0.01em] text-text-primary">
          Today&apos;s top market events
        </h2>
        <Caption className="ml-auto">Ranked by importance</Caption>
      </div>

      <div className="space-y-3">
        {events.map((article, index) => (
          <TopEventCard key={article.id} article={article} rank={index + 1} />
        ))}
      </div>
    </section>
  );
}
