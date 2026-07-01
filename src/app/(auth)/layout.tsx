import { Logo } from "@/components/brand/logo";
import { SkipLink } from "@/components/layout/skip-link";
import { PageTransition } from "@/components/motion/fade-in";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-bg-base lg:grid lg:grid-cols-2">
      <SkipLink />
      <div className="relative hidden flex-col justify-between border-r border-border-subtle bg-bg-surface-1 p-12 lg:flex">
        <div className="pointer-events-none absolute inset-0 gradient-radial-accent surface-noise" />
        <div className="relative">
          <Logo />
        </div>
        <div className="relative max-w-md">
          <blockquote className="text-[1.375rem] font-semibold leading-[1.35] tracking-[-0.02em] text-text-primary">
            &ldquo;I don&apos;t need someone to tell me to buy. I need someone to
            tell me what actually happened and who it affects.&rdquo;
          </blockquote>
          <p className="mt-5 text-sm text-text-muted">
            The problem AlphaSignal was built to solve
          </p>
        </div>
        <p className="relative text-xs text-text-muted">Not investment advice.</p>
      </div>
      <div
        id="main-content"
        className="flex min-h-screen flex-col justify-center px-4 py-12 sm:px-8"
      >
        <div className="mb-10 lg:hidden">
          <Logo />
        </div>
        <PageTransition className="mx-auto w-full max-w-[360px]">{children}</PageTransition>
      </div>
    </div>
  );
}
