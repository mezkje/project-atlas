import { PageTransition } from "@/components/motion/fade-in";
import { DemoSignalCard } from "@/components/marketing/landing-sections";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Card } from "@/components/ui/card";
import { Container, Section } from "@/components/ui/container";
import { MicroLabel } from "@/components/ui/typography";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How It Works",
  description: "From market event to structured understanding in seconds.",
};

const framework = [
  {
    title: "Event detection",
    body: "We ingest licensed news, SEC filings, and macro releases. Fifty headlines about the same story become one canonical event.",
  },
  {
    title: "Structured analysis",
    body: "AI generates a standardized signal: impact, direction, confidence, duration, winners, losers, and affected ETFs.",
  },
  {
    title: "Historical analogs",
    body: "Similar past events are retrieved with documented market reactions — so you know if this is a one-day spike or a multi-week shift.",
  },
  {
    title: "Morning Brief",
    body: "Your personalized digest arrives before the market open. Open AlphaSignal before TradingView.",
  },
];

export default function HowItWorksPage() {
  return (
    <PageTransition>
      <Section className="pt-32 pb-20 lg:pt-36">
        <Container size="marketing">
          <SectionHeading
            align="left"
            className="max-w-2xl"
            eyebrow="How it works"
            title="From headline to understanding in seconds"
            description="AlphaSignal is an event intelligence layer — not a prediction engine, not a news aggregator."
          />

          <div className="grid gap-14 lg:grid-cols-2 lg:items-start lg:gap-16">
            <div className="space-y-10">
              {framework.map((item, i) => (
                <article key={item.title}>
                  <MicroLabel>{String(i + 1).padStart(2, "0")}</MicroLabel>
                  <h2 className="mt-3 text-lg font-semibold tracking-[-0.015em] text-text-primary">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 max-w-prose text-sm leading-[1.625] text-text-muted">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
            <div className="lg:sticky lg:top-24">
              <Card padding="md" variant="inset">
                <MicroLabel>Example output</MicroLabel>
                <div className="mt-5">
                  <DemoSignalCard />
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>
    </PageTransition>
  );
}
