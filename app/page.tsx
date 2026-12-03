import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { CompanyIntro } from "@/components/home/CompanyIntro";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { ProcessSection } from "@/components/home/ProcessSection";
import { AchievementsSection } from "@/components/home/AchievementsSection";
import { IndustryDomains } from "@/components/home/IndustryDomains";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { MeetOurTeam } from "@/components/home/MeetOurTeam";
import { PremiumClientsSection } from "@/components/home/PremiumClientsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FAQSection } from "@/components/home/FAQSection";
import { BlogSection } from "@/components/home/BlogSection";
import { CTASection } from "@/components/common/CTASection";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* 1. Professional Hero Section */}
      <HeroSection />

      {/* 2. Clear Company Introduction */}
      <div data-aos="fade-up">
        <CompanyIntro />
      </div>

      {/* 3. Main Services Overview */}
      <div data-aos="fade-up">
        <ServicesOverview />
      </div>

      {/* 4. Our Process: Discover → Plan → Design → Develop → Launch */}
      <div data-aos="fade-up">
        <ProcessSection />
      </div>

      {/* 5. Our Achievements: Verified Numbers */}
      <div data-aos="fade-up">
        <AchievementsSection />
      </div>

      {/* 6. Featured Projects / Case Studies */}
      {/* <FeaturedProjects /> */}

      {/* 7. Industry Domains & Solutions */}
      <div data-aos="fade-up">
        <IndustryDomains />
      </div>

      {/* 8. Why Choose Us */}
      <div data-aos="fade-up">
        <WhyChooseUs />
      </div>

      {/* 9. Meet Our Team */}
      <div data-aos="fade-up">
        <MeetOurTeam />
      </div>

      {/* 10. Our Premium Clients */}
      <div data-aos="fade-up">
        <PremiumClientsSection />
      </div>

      {/* 11. Client Testimonials */}
      <div data-aos="fade-up">
        <TestimonialsSection />
      </div>

      {/* 10. Frequently Asked Questions */}
      <div data-aos="fade-up">
        <FAQSection />
      </div>

      {/* 11. Engineering Blog */}
      <div data-aos="fade-up">
        <BlogSection />
      </div>

      {/* 13. Strong Enquiry CTA */}
      <div data-aos="fade-up">
        <CTASection
          title="Let's Build Your Software & Website!"
          buttonText="Contact Us"
          buttonLink="/contact"
        />
      </div>
    </main>
  );
}
