import { createFileRoute } from "@tanstack/react-router";
import { useLandingAnimations } from "@/hooks/useLandingAnimations";
import { NavBar } from "@/components/NavBar";
import { Hero } from "@/components/Hero";
import { AdvantageSection } from "@/components/AdvantageSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ChecklistSection } from "@/components/ChecklistSection";
import { ScoreSection } from "@/components/ScoreSection";
import { ReportSection } from "@/components/ReportSection";
import { PricingSection } from "@/components/PricingSection";
import { WhyNowSection } from "@/components/WhyNowSection";
import { PrivacySection } from "@/components/PrivacySection";
import { SectorsSection } from "@/components/SectorsSection";
import { CredentialsStrip } from "@/components/CredentialsStrip";
import { FaqSection } from "@/components/FaqSection";
import { LeadForm } from "@/components/LeadForm";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { AiChat } from "@/components/AiChat";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

function LandingPage() {
  useLandingAnimations();

  return (
    <>
      <div className="rail">
        <div className="head" id="scanhead" />
      </div>
      <NavBar />
      <div className="page">
        <Hero />
        <AdvantageSection />
        <ProcessSection />
        <ChecklistSection />
        <ScoreSection />
        <ReportSection />
        <PricingSection />
        <WhyNowSection />
        <PrivacySection />
        <SectorsSection />
        <CredentialsStrip />
        <FaqSection />
        <LeadForm />
        <Footer />
      </div>
      <MobileStickyBar />
      <AiChat />
    </>
  );
}
