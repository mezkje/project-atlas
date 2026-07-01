import { PageTransition } from "@/components/motion/fade-in";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { Star } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Watchlists",
};

export default function WatchlistsPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl">
        <PageHeader
          title="Watchlists"
          description="Personalize your Morning Brief and alerts."
        />

        <EmptyState
          icon={Star}
          title="Your watchlist is empty"
          description="Add tickers to personalize your Morning Brief. Watchlist management arrives with event intelligence."
          action={{ label: "View pricing", href: "/pricing" }}
        />
      </div>
    </PageTransition>
  );
}
