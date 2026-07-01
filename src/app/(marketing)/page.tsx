import {
  CtaSection,
  FaqSection,
  HeroSection,
  HowItWorksSection,
  PricingPreviewSection,
  ProblemSection,
  ThirteenQuestionsSection,
} from "@/components/marketing/landing-sections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <ThirteenQuestionsSection />
      <PricingPreviewSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
