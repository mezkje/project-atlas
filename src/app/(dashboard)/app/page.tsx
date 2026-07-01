import { PageTransition } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { SkeletonPage } from "@/components/ui/skeleton";
import { Caption } from "@/components/ui/typography";
import { Sunrise } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Morning Brief",
};

function BriefContent() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl">
        <PageHeader
          title="Good morning."
          description="Your personalized Morning Brief will appear here once event intelligence is live."
        >
          <div className="flex flex-wrap gap-2">
            <Badge variant="default">Event feed</Badge>
            <Badge variant="default">Watchlist personalization</Badge>
          </div>
        </PageHeader>

        <Card variant="featured" padding="lg" className="mb-10">
          <Badge variant="accent" className="mb-4">
            Coming soon
          </Badge>
          <h2 className="text-lg font-semibold tracking-[-0.015em] text-text-primary">
            Priority events overnight
          </h2>
          <p className="mt-2.5 max-w-prose text-sm leading-[1.625] text-text-muted">
            Your highest-importance events, watchlist impacts, and market context
            — delivered before you open your charts.
          </p>
        </Card>

        <EmptyState
          icon={Sunrise}
          title="Morning Brief is not live yet"
          description="We're building the intelligence layer. This shell previews the experience your morning routine will live in."
          action={{ label: "Explore the feed", href: "/app/feed" }}
        />

        <Caption className="mt-10 block text-center">
          Delayed market data · Not investment advice
        </Caption>
      </div>
    </PageTransition>
  );
}

export default function BriefPage() {
  return (
    <Suspense fallback={<SkeletonPage />}>
      <BriefContent />
    </Suspense>
  );
}
