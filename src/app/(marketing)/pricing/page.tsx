import { PageTransition } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container, Section, SectionHeader } from "@/components/ui/container";
import { DisplayLG, BodyMD } from "@/components/ui/typography";
import { Check } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple, transparent pricing for event intelligence.",
};

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "",
    description: "Explore event intelligence with essential access.",
    features: [
      "5 watchlist tickers",
      "10 signals per day",
      "Morning Brief email",
      "7-day signal history",
      "15-min delayed context",
    ],
    cta: "Start free",
    href: "/signup",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$69",
    period: "/mo",
    description: "For active traders who need clarity every morning.",
    features: [
      "50 watchlist tickers",
      "Unlimited signals",
      "Full signal history",
      "Email alerts",
      "Priority Morning Brief",
    ],
    cta: "Start 14-day trial",
    href: "/signup",
    highlighted: true,
  },
  {
    name: "Trader",
    price: "$149",
    period: "/mo",
    description: "For professionals who need speed and depth.",
    features: [
      "200 watchlist tickers",
      "Near real-time refresh",
      "Advanced alert rules",
      "API access (coming soon)",
      "Priority support",
    ],
    cta: "Start 14-day trial",
    href: "/signup",
    highlighted: false,
  },
];

export default function PricingPage() {
  return (
    <PageTransition>
      <Section className="pt-32 pb-20 lg:pt-36">
        <Container size="marketing">
          <SectionHeader>
            <DisplayLG as="h1">Pricing</DisplayLG>
            <BodyMD className="mt-4 text-text-muted">
              Start free. Upgrade when AlphaSignal becomes part of your morning
              routine. No hidden fees.
            </BodyMD>
          </SectionHeader>

          <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                padding="lg"
                variant={plan.highlighted ? "elevated" : "default"}
                className={
                  plan.highlighted
                    ? "relative border-accent-primary lg:-mt-1 lg:mb-1"
                    : "h-full"
                }
              >
                {plan.highlighted ? (
                  <Badge variant="accent" className="absolute -top-2.5 left-5">
                    Recommended
                  </Badge>
                ) : null}
                <p className="text-sm font-medium text-text-muted">{plan.name}</p>
                <p className="mt-3 font-mono text-4xl font-semibold tracking-[-0.02em] tabular-nums text-text-primary">
                  {plan.price}
                  <span className="text-base font-normal text-text-muted">
                    {plan.period}
                  </span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {plan.description}
                </p>
                <ul className="mt-7 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-text-secondary">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-semantic-bull"
                        aria-hidden
                      />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.href}
                  className={buttonVariants({
                    variant: plan.highlighted ? "primary" : "secondary",
                    className: "mt-8 w-full",
                  })}
                >
                  {plan.cta}
                </Link>
              </Card>
            ))}
          </div>

          <p className="mt-14 text-center text-xs leading-relaxed text-text-muted">
            Annual billing available at launch. All plans include access to our
            structured 13-question event framework. Not investment advice.
          </p>
        </Container>
      </Section>
    </PageTransition>
  );
}
