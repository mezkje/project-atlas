import { PageTransition } from "@/components/motion/fade-in";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { SkeletonCard } from "@/components/ui/skeleton";
import { Radio } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Live Feed",
};

function FeedContent() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl">
        <PageHeader
          title="Live Feed"
          description="Ranked stream of analyzed market events."
        />

        <div className="mb-8 space-y-3" aria-hidden>
          <SkeletonCard />
          <SkeletonCard className="opacity-50" />
        </div>

        <EmptyState
          icon={Radio}
          title="No signals yet"
          description="Event intelligence will populate this feed with ranked Signal Cards — impact, confidence, and affected tickers."
          action={{ label: "Back to Morning Brief", href: "/app" }}
        />
      </div>
    </PageTransition>
  );
}

export default function FeedPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl space-y-3">
          <SkeletonCard />
          <SkeletonCard />
        </div>
      }
    >
      <FeedContent />
    </Suspense>
  );
}
