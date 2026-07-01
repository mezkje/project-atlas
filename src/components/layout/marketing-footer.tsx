import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/ui/container";
import { Divider } from "@/components/ui/divider";
import { MicroLabel } from "@/components/ui/typography";
import Link from "next/link";

const footerLinks = {
  Product: [
    { href: "/how-it-works", label: "How It Works" },
    { href: "/pricing", label: "Pricing" },
    { href: "/app", label: "App" },
  ],
  Legal: [
    { href: "#", label: "Terms" },
    { href: "#", label: "Privacy" },
    { href: "#", label: "Disclaimer" },
  ],
};

export function MarketingFooter() {
  return (
    <footer className="border-t border-border-subtle bg-bg-surface-1">
      <Container size="marketing" className="py-14 lg:py-20">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-[1.625] text-text-muted">
              Event intelligence for traders. Understand what happened, why it
              matters, and who is affected — with historical context and honest
              confidence.
            </p>
            <p className="mt-5 text-xs leading-relaxed text-text-muted">
              Not investment advice. Past performance does not guarantee future
              results.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <MicroLabel className="mb-4 block">{title}</MicroLabel>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-muted transition-colors duration-[150ms] hover:text-text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:rounded-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Divider className="my-10" />

        <p className="text-xs text-text-muted">
          © {new Date().getFullYear()} AlphaSignal. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
