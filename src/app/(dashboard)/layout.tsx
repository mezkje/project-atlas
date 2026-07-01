import { SkipLink } from "@/components/layout/skip-link";
import { AppShell } from "@/components/layout/app-shell";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SkipLink />
      <AppShell>{children}</AppShell>
    </>
  );
}
