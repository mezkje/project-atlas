/**
 * AlphaSignal API client — news + AI analysis endpoints.
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export type ReasonedText = {
  answer: string;
  reasoning: string;
};

export type CompanyImpact = {
  ticker: string;
  reasoning: string;
};

export type SentimentResult = {
  sentiment: "bullish" | "bearish" | "neutral";
  reasoning: string;
};

export type ConfidenceResult = {
  level: "low" | "medium" | "high";
  reasoning: string;
};

export type AnalysisContent = {
  what_happened: ReasonedText;
  why_it_matters: ReasonedText;
  expected_or_unexpected: ReasonedText;
  companies_benefit: CompanyImpact[];
  companies_negatively_affected: CompanyImpact[];
  overall_sentiment: SentimentResult;
  confidence: ConfidenceResult;
  biggest_uncertainty: ReasonedText;
  monitor_next: ReasonedText;
  one_sentence_takeaway: ReasonedText;
};

export type ImportanceFactors = {
  affected_companies: string[];
  sectors_affected: string[];
  etfs_affected: string[];
  event_scope: "macro" | "sector" | "company";
  impact_duration: "short" | "medium" | "long";
  confidence_level: "low" | "medium" | "high";
  companies_score: number;
  market_cap_score: number;
  sectors_score: number;
  etfs_score: number;
  scope_score: number;
  confidence_score: number;
  duration_score: number;
  composite_score: number;
};

export type ArticleAnalysis = {
  id: string;
  article_id: string;
  status: "pending" | "processing" | "completed" | "failed";
  provider: string;
  model_name: string;
  analysis: AnalysisContent | null;
  importance_score: number | null;
  importance_factors: ImportanceFactors | null;
  error_message: string | null;
  created_at: string;
  updated_at: string;
};

export type NewsArticle = {
  id: string;
  external_id: string;
  source: string;
  headline: string;
  body: string | null;
  url: string | null;
  published_at: string;
  received_at: string;
  related_tickers: string[];
  categories: string[];
  analysis: ArticleAnalysis | null;
};

export type NewsListResponse = {
  items: NewsArticle[];
  total: number;
  limit: number;
  offset: number;
};

export type HealthResponse = {
  status: string;
  database: string;
  news_provider: string;
  ai_provider: string;
  ai_enabled: boolean;
  version: string;
};

export type TopEventsResponse = {
  items: NewsArticle[];
  limit: number;
  ranked_by: string;
};

export async function fetchTopEvents(limit = 5): Promise<TopEventsResponse> {
  const res = await fetch(`${API_URL}/news/top-events?limit=${limit}`, {
    next: { revalidate: 30 },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch top events: ${res.status}`);
  }
  return res.json();
}

export async function fetchNews(params?: {
  limit?: number;
  offset?: number;
  source?: string;
}): Promise<NewsListResponse> {
  const search = new URLSearchParams();
  if (params?.limit) search.set("limit", String(params.limit));
  if (params?.offset) search.set("offset", String(params.offset));
  if (params?.source) search.set("source", params.source);

  const qs = search.toString();
  const url = `${API_URL}/news${qs ? `?${qs}` : ""}`;

  const res = await fetch(url, { next: { revalidate: 30 } });
  if (!res.ok) {
    throw new Error(`Failed to fetch news: ${res.status}`);
  }
  return res.json();
}

export async function fetchNewsArticle(id: string): Promise<NewsArticle> {
  const res = await fetch(`${API_URL}/news/${id}`, { next: { revalidate: 30 } });
  if (!res.ok) {
    throw new Error(`Failed to fetch article: ${res.status}`);
  }
  return res.json();
}

export async function fetchHealth(): Promise<HealthResponse> {
  const res = await fetch(`${API_URL}/health`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Health check failed: ${res.status}`);
  }
  return res.json();
}
