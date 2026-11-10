import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { StatsSection } from "@/components/home/StatsSection";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { TechStackShowcase } from "@/components/home/TechStackShowcase";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { CTASection } from "@/components/common/CTASection";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <StatsSection />
      <ServicesOverview />
      <TechStackShowcase />
      <WhyChooseUs />
      <CTASection />
    </main>
  );
}
