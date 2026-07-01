import { PageTransition } from "@/components/motion/fade-in";
import { Card } from "@/components/ui/card";
import { Divider } from "@/components/ui/divider";
import { PageHeader } from "@/components/ui/page-header";
import { MicroLabel } from "@/components/ui/typography";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings",
};

export default function SettingsPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-xl">
        <PageHeader
          title="Settings"
          description="Account preferences and billing."
        />

        <div className="space-y-10">
          <section aria-labelledby="profile-settings">
            <MicroLabel id="profile-settings" className="mb-3 block">
              Profile
            </MicroLabel>
            <Card padding="md">
              <p className="text-sm leading-relaxed text-text-muted">
                Profile settings will be available with authentication in a future
                release.
              </p>
            </Card>
          </section>

          <Divider />

          <section aria-labelledby="notification-settings">
            <MicroLabel id="notification-settings" className="mb-3 block">
              Notifications
            </MicroLabel>
            <Card padding="md">
              <p className="text-sm leading-relaxed text-text-muted">
                Morning Brief delivery time, email alerts, and quiet hours —
                coming soon.
              </p>
            </Card>
          </section>

          <Divider />

          <section aria-labelledby="billing-settings">
            <MicroLabel id="billing-settings" className="mb-3 block">
              Billing
            </MicroLabel>
            <Card padding="md">
              <p className="text-sm leading-relaxed text-text-muted">
                Subscription management will be available in a future release.
              </p>
            </Card>
          </section>
        </div>
      </div>
    </PageTransition>
  );
}
