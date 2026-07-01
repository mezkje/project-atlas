import { AnalysisPanel } from "@/components/intelligence/analysis-panel";
import { TopMarketEvents } from "@/components/intelligence/top-market-events";
import { PageTransition } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { Caption, MicroLabel } from "@/components/ui/typography";
import { fetchHealth, fetchNews, fetchTopEvents } from "@/lib/api/news";
import { Brain, Newspaper } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Intelligence Feed",
};

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(new Date(iso));
}

function sentimentBadge(analysis: Awaited<ReturnType<typeof fetchNews>>["items"][0]["analysis"]) {
  if (!analysis?.analysis) return null;
  const s = analysis.analysis.overall_sentiment.sentiment;
  const variant = s === "bullish" ? "bull" : s === "bearish" ? "bear" : "neutral";
  return <Badge variant={variant}>{s.charAt(0).toUpperCase() + s.slice(1)}</Badge>;
}

function importanceBadge(score: number | null | undefined) {
  if (!score) return null;
  const variant =
    score >= 8 ? "critical" : score >= 6 ? "warning" : score >= 4 ? "neutral" : "default";
  return <Badge variant={variant}>Importance {score}/10</Badge>;
}

export default async function IntelligenceFeedPage() {
  let articles: Awaited<ReturnType<typeof fetchNews>>["items"] = [];
  let topEvents: Awaited<ReturnType<typeof fetchTopEvents>>["items"] = [];
  let total = 0;
  let newsProvider = "unknown";
  let aiProvider = "unknown";
  let error: string | null = null;

  try {
    const [news, health, top] = await Promise.all([
      fetchNews({ limit: 50 }),
      fetchHealth(),
      fetchTopEvents(5),
    ]);
    articles = news.items;
    topEvents = top.items;
    total = news.total;
    newsProvider = health.news_provider;
    aiProvider = health.ai_provider;
  } catch (e) {
    error = e instanceof Error ? e.message : "Failed to connect to API";
  }

  const analyzedCount = articles.filter((a) => a.analysis?.status === "completed").length;

  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl">
        <PageHeader
          title="Intelligence feed"
          description="Top market events ranked by importance — then the full feed below."
        >
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">
              <Brain className="mr-1 size-3" aria-hidden />
              AI: {aiProvider}
            </Badge>
            <Badge variant="default">News: {newsProvider}</Badge>
            <Badge variant="default">
              {analyzedCount}/{total} analyzed
            </Badge>
          </div>
        </PageHeader>

        {error ? (
          <EmptyState
            icon={Newspaper}
            title="API unavailable"
            description={`Could not reach the API at ${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000"}. ${error}`}
          />
        ) : articles.length === 0 ? (
          <EmptyState
            icon={Newspaper}
            title="No articles yet"
            description="The background worker fetches news every few minutes and runs AI analysis automatically."
          />
        ) : (
          <>
            <TopMarketEvents events={topEvents} />

            <div className="mb-4 flex items-center justify-between">
              <MicroLabel className="normal-case tracking-normal text-text-secondary">
                Full intelligence feed
              </MicroLabel>
              <Caption>Sorted by publication time</Caption>
            </div>

            <div className="space-y-4">
              {articles.map((article) => (
                <Card key={article.id} padding="md" variant="default">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <Badge variant="category">{article.source}</Badge>
                    {article.categories.slice(0, 2).map((cat) => (
                      <Badge key={cat} variant="default">
                        {cat}
                      </Badge>
                    ))}
                    {importanceBadge(article.analysis?.importance_score)}
                    {sentimentBadge(article.analysis)}
                    <Caption className="ml-auto">{formatDate(article.published_at)}</Caption>
                  </div>

                  <h2 className="text-base font-semibold leading-snug tracking-[-0.01em] text-text-primary">
                    {article.url ? (
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-accent-primary"
                      >
                        {article.headline}
                      </a>
                    ) : (
                      article.headline
                    )}
                  </h2>

                  {article.body ? (
                    <p className="mt-2 line-clamp-2 text-sm leading-[1.625] text-text-muted">
                      {article.body}
                    </p>
                  ) : null}

                  {article.related_tickers.length > 0 ? (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <MicroLabel className="mr-1 self-center normal-case tracking-normal">
                        Tickers
                      </MicroLabel>
                      {article.related_tickers.map((ticker) => (
                        <Chip key={ticker} interactive={false}>
                          {ticker}
                        </Chip>
                      ))}
                    </div>
                  ) : null}

                  {article.analysis ? (
                    <AnalysisPanel analysis={article.analysis} compact />
                  ) : (
                    <div className="mt-4 border-t border-border-subtle pt-3">
                      <Caption className="flex items-center gap-1.5 text-text-muted">
                        <Brain className="size-3.5 animate-pulse" aria-hidden />
                        Analysis queued…
                      </Caption>
                    </div>
                  )}

                  <div className="mt-3 flex items-center justify-end border-t border-border-subtle pt-3">
                    <Link
                      href={`/app/news/${article.id}`}
                      className="text-xs font-medium text-accent-primary hover:text-accent-primary-hover"
                    >
                      Full analysis →
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </PageTransition>
  );
}
