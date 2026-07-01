"use client";

import { SectionHeading } from "@/components/marketing/section-heading";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { ImpactMeter } from "@/components/ui/impact-meter";
import { MicroLabel, MonoText } from "@/components/ui/typography";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const ease = [0.25, 0.1, 0.25, 1] as const;

/**
 * Static marketing demo — illustrative UI only, not live signal data.
 */
export function DemoSignalCard({ className }: { className?: string }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card
      variant="interactive"
      padding="lg"
      className={cn("relative overflow-hidden shadow-elevation-1", className)}
    >
      <div className="relative">
        <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="flex items-center gap-1.5" aria-hidden>
            <span className="size-2 rounded-full bg-importance-high" />
            <MonoText className="text-xs text-importance-high">8</MonoText>
          </span>
          <span className="text-xs text-text-muted">Sample · Macro · Fed</span>
          <Badge variant="accent">Demo</Badge>
        </div>

        <h3 className="text-xl font-semibold leading-snug tracking-[-0.02em] text-text-primary lg:text-2xl lg:leading-8">
          Fed holds rates at 5.25%, signals September cut likely
        </h3>

        <dl className="mt-5 grid gap-3 sm:grid-cols-3">
          <div>
            <dt className="text-[11px] font-medium tracking-[0.04em] text-text-muted uppercase">
              Impact
            </dt>
            <dd className="mt-1">
              <MonoText className="text-sm text-semantic-bull">+38 Bullish</MonoText>
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-medium tracking-[0.04em] text-text-muted uppercase">
              Confidence
            </dt>
            <dd className="mt-1 text-sm text-text-secondary">
              <span className="font-medium text-confidence-high">High</span>
              <span className="text-text-muted"> · 71%</span>
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-medium tracking-[0.04em] text-text-muted uppercase">
              Duration
            </dt>
            <dd className="mt-1 text-sm text-text-secondary">1–2 weeks</dd>
          </div>
        </dl>

        <div className="mt-5">
          <ImpactMeter value={38} />
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Chip interactive={false}>SPY</Chip>
          <Chip interactive={false}>QQQ</Chip>
          <Chip interactive={false}>XLF</Chip>
          <Chip interactive={false}>TLT</Chip>
          <span className="self-center text-xs text-text-muted">+8 more</span>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="mt-6 flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent-primary transition-colors hover:text-accent-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg-surface-2"
        >
          {expanded ? "Hide full analysis" : "Expand 13-question analysis"}
          <ChevronDown
            className={cn(
              "size-4 transition-transform duration-[250ms]",
              expanded && "rotate-180",
            )}
            aria-hidden
          />
        </button>

        <motion.div
          initial={false}
          animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
          transition={{ duration: 0.25, ease }}
          className="overflow-hidden"
        >
          <div className="mt-6 space-y-8 border-t border-border-subtle pt-8">
            <div>
              <MicroLabel>What happened</MicroLabel>
              <p className="mt-3 max-w-prose text-sm leading-[1.625] text-text-secondary">
                The Federal Reserve held the federal funds rate at 5.25% while
                updating forward guidance to signal a higher probability of a
                September rate cut.
              </p>
            </div>
            <div>
              <MicroLabel>Why it matters</MicroLabel>
              <p className="mt-3 max-w-prose text-sm leading-[1.625] text-text-secondary">
                Rate-sensitive growth equities and financials typically reprice
                quickly on pivot signals. Bond markets often move before equities
                fully digest the shift.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <MicroLabel>Winners</MicroLabel>
                <ul className="mt-3 space-y-2.5">
                  {["XLF +42", "SPY +35", "QQQ +28"].map((w) => (
                    <li key={w} className="flex items-center gap-2.5 text-sm">
                      <span className="size-1.5 shrink-0 rounded-full bg-semantic-bull" />
                      <MonoText className="text-semantic-bull">{w}</MonoText>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <MicroLabel>Losers</MicroLabel>
                <ul className="mt-3 space-y-2.5">
                  {["TLT −28", "GLD −15"].map((l) => (
                    <li key={l} className="flex items-center gap-2.5 text-sm">
                      <span className="size-1.5 shrink-0 rounded-full bg-semantic-bear" />
                      <MonoText className="text-semantic-bear">{l}</MonoText>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-text-muted">
              Sample analysis for demonstration. Sign up to see live event
              intelligence.
            </p>
          </div>
        </motion.div>
      </div>
    </Card>
  );
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="pointer-events-none absolute inset-0 gradient-radial-accent surface-noise" />
      <div className="relative mx-auto grid max-w-marketing gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease }}
        >
          <MicroLabel className="mb-4 block text-accent-primary">Event intelligence</MicroLabel>
          <h1 className="text-balance text-[2.125rem] font-semibold leading-[1.12] tracking-[-0.035em] text-text-primary sm:text-display-md lg:text-[3.25rem] lg:leading-[1.08]">
            Understand the market.
            <br />
            Instantly.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-[1.625] text-text-secondary lg:text-[1.0625rem]">
            Every important event — explained with impact, historical analogs, and
            honest confidence. Not predictions. Clarity.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="/signup" className={buttonVariants({ size: "lg" })}>
              Start free
            </Link>
            <Link
              href="#demo"
              className={buttonVariants({ variant: "ghost", size: "lg" })}
            >
              See live example
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <p className="mt-7 text-xs leading-relaxed text-text-muted">
            Built for serious traders · Not investment advice
          </p>
        </motion.div>

        <motion.div
          id="demo"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease }}
        >
          <DemoSignalCard />
        </motion.div>
      </div>
    </section>
  );
}

const problems = [
  {
    title: "Too much news",
    description:
      "Fifty headlines about the same event. Zero synthesis. Hours lost every morning.",
  },
  {
    title: 'No "so what"',
    description:
      "Headlines tell you what happened. They don't tell you who wins, who loses, or how much it matters.",
  },
  {
    title: "Generic AI lies",
    description:
      "ChatGPT sounds confident and hallucinates tickers. Traders need grounded intelligence.",
  },
];

export function ProblemSection() {
  return (
    <section className="border-y border-border-subtle bg-bg-surface-1 py-20 lg:py-28">
      <div className="mx-auto max-w-marketing px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The problem"
          title="Markets move fast. Understanding shouldn't be slow."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {problems.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.06, duration: 0.3, ease }}
            >
              <Card variant="interactive" padding="lg" className="h-full">
                <h3 className="text-base font-semibold tracking-[-0.01em] text-text-primary">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.625] text-text-muted">{p.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  {
    step: "01",
    title: "We detect events",
    description:
      "Licensed news, SEC filings, and macro releases — deduplicated into one canonical story.",
  },
  {
    step: "02",
    title: "AI analyzes impact",
    description:
      "Structured analysis across 13 dimensions: winners, losers, ETFs, analogs, confidence.",
  },
  {
    step: "03",
    title: "You act with clarity",
    description:
      "Open your morning brief before charts. Know exactly what matters and why.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-marketing px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="From headline to understanding in seconds"
        />
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.3, ease }}
              className="relative border-l border-border-subtle pl-6 md:border-l-0 md:pl-0"
            >
              <span className="font-mono text-sm font-medium text-accent-primary">{s.step}</span>
              <h3 className="mt-3 text-lg font-semibold tracking-[-0.015em] text-text-primary">
                {s.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.625] text-text-muted">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const thirteenQuestions = [
  "What happened?",
  "Why does it matter?",
  "Which companies are affected?",
  "Which sectors are affected?",
  "Which ETFs are affected?",
  "Who are the winners?",
  "Who are the losers?",
  "How important is this event?",
  "What similar events happened?",
  "How did the market react?",
  "Expected market impact?",
  "Expected duration?",
  "How confident is the AI?",
];

export function ThirteenQuestionsSection() {
  return (
    <section className="border-y border-border-subtle bg-bg-surface-1 py-20 lg:py-28">
      <div className="mx-auto max-w-marketing px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The framework"
          title="Thirteen questions. One answer."
          description="Every important event is analyzed through the same rigorous framework."
        />
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {thirteenQuestions.map((q, i) => (
            <motion.div
              key={q}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ delay: i * 0.015, duration: 0.22, ease }}
              className="flex items-start gap-3.5 rounded-lg border border-border-subtle bg-bg-surface-2/80 px-4 py-3.5 transition-colors hover:border-border-default"
            >
              <span className="mt-0.5 font-mono text-[11px] text-text-muted tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-sm leading-snug text-text-secondary">{q}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PricingPreviewSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-marketing px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple, transparent pricing"
          description="Start free. Upgrade when AlphaSignal becomes your morning ritual."
        />
        <div className="mx-auto grid max-w-3xl gap-5 md:grid-cols-2">
          <Card padding="lg">
            <p className="text-sm font-medium text-text-muted">Free</p>
            <p className="mt-3 font-mono text-4xl font-semibold tabular-nums text-text-primary">
              $0
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-text-secondary">
              <li>5 watchlist tickers</li>
              <li>10 signals per day</li>
              <li>Morning Brief email</li>
            </ul>
            <Link
              href="/signup"
              className={buttonVariants({ variant: "secondary", className: "mt-8 w-full" })}
            >
              Start free
            </Link>
          </Card>
          <Card padding="lg" variant="elevated" className="relative border-accent-primary">
            <Badge variant="accent" className="absolute -top-2.5 left-5">
              Recommended
            </Badge>
            <p className="text-sm font-medium text-text-muted">Pro</p>
            <p className="mt-3 font-mono text-4xl font-semibold tabular-nums text-text-primary">
              $69
              <span className="text-base font-normal text-text-muted">/mo</span>
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-text-secondary">
              <li>50 watchlist tickers</li>
              <li>Unlimited signals</li>
              <li>Full history & alerts</li>
            </ul>
            <Link href="/signup" className={buttonVariants({ className: "mt-8 w-full" })}>
              Start 14-day trial
            </Link>
          </Card>
        </div>
        <p className="mt-10 text-center">
          <Link
            href="/pricing"
            className="text-sm font-medium text-accent-primary transition-colors hover:text-accent-primary-hover"
          >
            View full pricing →
          </Link>
        </p>
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "Is AlphaSignal investment advice?",
    a: "No. AlphaSignal provides informational event analysis only. We do not recommend specific trades or guarantee outcomes.",
  },
  {
    q: "Do you predict stock prices?",
    a: "No. We estimate expected impact direction and magnitude with confidence bounds, grounded in historical analogs.",
  },
  {
    q: "How is this different from ChatGPT?",
    a: "Every analysis is structured, sourced, and tied to our event framework — not free-form text that can hallucinate.",
  },
];

export function FaqSection() {
  return (
    <section className="border-t border-border-subtle bg-bg-surface-1 py-20 lg:py-28">
      <div className="mx-auto max-w-prose px-4 sm:px-6">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
        <dl className="divide-y divide-border-subtle">
          {faqs.map((faq) => (
            <div key={faq.q} className="py-6 first:pt-0 last:pb-0">
              <dt className="text-base font-semibold tracking-[-0.01em] text-text-primary">
                {faq.q}
              </dt>
              <dd className="mt-2.5 text-sm leading-[1.625] text-text-muted">{faq.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-marketing px-4 text-center sm:px-6 lg:px-8">
        <SectionHeading
          title="The first site you open every morning."
          description="Join traders who start with clarity — before charts, before noise."
        />
        <Link href="/signup" className={buttonVariants({ size: "lg" })}>
          Start free — no credit card required
        </Link>
      </div>
    </section>
  );
}
