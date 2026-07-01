import { PageTransition } from "@/components/motion/fade-in";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { Bell } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Alerts",
};

export default function AlertsPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl">
        <PageHeader
          title="Alerts"
          description="Get notified when important events affect your watchlist."
        />

        <EmptyState
          icon={Bell}
          title="No alerts yet"
          description="Create alert rules when event intelligence goes live — email and push notifications included."
          action={{ label: "Learn how it works", href: "/how-it-works" }}
        />
      </div>
    </PageTransition>
  );
}
