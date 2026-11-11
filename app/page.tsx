import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { CompanyIntro } from "@/components/home/CompanyIntro";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { ProcessSection } from "@/components/home/ProcessSection";
import { AchievementsSection } from "@/components/home/AchievementsSection";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { IndustryDomains } from "@/components/home/IndustryDomains";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FAQSection } from "@/components/home/FAQSection";
import { CTASection } from "@/components/common/CTASection";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* 1. Professional Hero Section */}
      <HeroSection />

      {/* 2. Clear Company Introduction */}
      <CompanyIntro />

      {/* 3. Main Services Overview */}
      <ServicesOverview />

      {/* 4. Our Process: Discover → Plan → Design → Develop → Launch */}
      <ProcessSection />

      {/* 5. Our Achievements: Verified Numbers */}
      <AchievementsSection />

      {/* 6. Featured Projects / Case Studies */}
      {/* <FeaturedProjects /> */}

      {/* 7. Industry Domains & Solutions */}
      <IndustryDomains />

      {/* 8. Why Choose Us */}
      <WhyChooseUs />

      {/* 9. Client Testimonials */}
      <TestimonialsSection />

      {/* 10. Frequently Asked Questions */}
      <FAQSection />

      {/* 11. Strong Enquiry CTA */}
      <CTASection
        title="Ready to Build Your Enterprise Digital Solution?"
        subtitle="Connect directly with our senior software architects to review your technical specifications under NDA."
        buttonText="Request Project Proposal"
        buttonLink="/enquiry"
      />
    </main>
  );
}
