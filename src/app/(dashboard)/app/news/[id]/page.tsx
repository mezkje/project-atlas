import { AnalysisPanel } from "@/components/intelligence/analysis-panel";
import { PageTransition } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { buttonVariants } from "@/components/ui/button";
import { MicroLabel } from "@/components/ui/typography";
import { fetchNewsArticle } from "@/lib/api/news";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const { id } = await params;
    const article = await fetchNewsArticle(id);
    return { title: article.headline.slice(0, 60) };
  } catch {
    return { title: "Article" };
  }
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso));
}

export default async function NewsArticlePage({ params }: Props) {
  const { id } = await params;

  let article;
  try {
    article = await fetchNewsArticle(id);
  } catch {
    notFound();
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl">
        <Link
          href="/app/news"
          className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-6")}
        >
          ← Back to intelligence feed
        </Link>

        <Card padding="lg">
          <div className="mb-4 flex flex-wrap gap-2">
            <Badge variant="category">{article.source}</Badge>
            {article.categories.map((cat) => (
              <Badge key={cat} variant="default">
                {cat}
              </Badge>
            ))}
          </div>

          <h1 className="text-2xl font-semibold leading-snug tracking-[-0.02em] text-text-primary">
            {article.headline}
          </h1>

          <dl className="mt-4 grid gap-2 text-sm text-text-muted sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-wide">Published</dt>
              <dd className="text-text-secondary">{formatDate(article.published_at)}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide">Received</dt>
              <dd className="text-text-secondary">{formatDate(article.received_at)}</dd>
            </div>
          </dl>

          {article.body ? (
            <div className="mt-6">
              <MicroLabel>Article</MicroLabel>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-[1.625] text-text-secondary">
                {article.body}
              </p>
            </div>
          ) : null}

          {article.related_tickers.length > 0 ? (
            <div className="mt-6">
              <MicroLabel>Related tickers</MicroLabel>
              <div className="mt-2 flex flex-wrap gap-2">
                {article.related_tickers.map((ticker) => (
                  <Chip key={ticker} interactive={false}>
                    {ticker}
                  </Chip>
                ))}
              </div>
            </div>
          ) : null}

          {article.url ? (
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block text-sm font-medium text-accent-primary hover:underline"
            >
              Open original source →
            </a>
          ) : null}
        </Card>

        <div className="mt-4">
          {article.analysis ? (
            <AnalysisPanel analysis={article.analysis} />
          ) : (
            <Card padding="md">
              <MicroLabel>AI Analysis</MicroLabel>
              <p className="mt-2 text-sm text-text-muted">
                Analysis is being generated. Refresh in a moment.
              </p>
            </Card>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
