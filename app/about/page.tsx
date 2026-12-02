import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/common/CTASection";
import { LeadershipSection } from "@/components/about/LeadershipSection";
import { JourneyTimeline } from "@/components/about/JourneyTimeline";
import { ValuesStories } from "@/components/about/ValuesStories";
import { OfficeLocation } from "@/components/about/OfficeLocation";

export const metadata: Metadata = {
  title: "About Us | Macreel Infosoft Pvt. Ltd.",
  description:
    "Learn about Macreel Infosoft Pvt. Ltd., our 12+ years of software engineering excellence, Board of Directors (Manish Tyagi & Priyanka Maindolia), core values, and corporate journey.",
};

export default function AboutPage() {
  const pillars = [
    {
      label: "Our Mission",
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
    },
    {
      label: "Our Vision",
      image:
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80",
    },
    {
      label: "Our Values",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80",
    },
    {
      label: "Engineering Hub",
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Full-Width Dark Banner Header (Matches Reference) */}
      <section className="w-full bg-primary-light/70 text-foreground py-12 sm:py-14 border-b border-primary-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Established 2011 • Noida Sector 63
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
            About Company
          </h1>
          <div className="w-12 h-0.5 bg-primary mx-auto mt-4" />
        </div>
      </section>

      {/* 1. Clean 2-Column Intro + 2x2 Visual Mosaic */}
      <section className="w-full bg-white border-b border-slate-200/80 pt-8 pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "About Us" }]} />

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Editorial Headline & Narrative */}
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Custom Software Development Company
              </p>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Engineering Enterprise Software on Principles of{" "}
                <span className="text-primary">Rigor, Quality & Trust.</span>
              </h2>

              <p className="text-base text-slate-600 leading-relaxed">
                Founded in 2011 in Delhi-NCR,{" "}
                <strong className="text-slate-900 font-semibold">Macreel Infosoft Pvt. Ltd.</strong>{" "}
                is a specialized custom software development company headquartered in Noida Sector 63. Over 12+ years, we have designed, engineered, and delivered business software systems for 320+ enterprises and high-growth organizations.
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Guided by seasoned technology leadership from global IT firms including HCL Technologies and operations governance from Bank of America, we unite enterprise-grade discipline with agile software delivery.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <a
                  href="#leadership"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-xs sm:text-sm text-white bg-primary hover:bg-primary-hover transition-colors"
                >
                  Meet Our Directors
                  <Icon name="arrow-right" size={15} />
                </a>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700 hover:text-primary transition-colors px-2 py-3"
                >
                  Explore Services
                  <Icon name="arrow-right" size={14} />
                </Link>
              </div>
            </div>

            {/* Right Column: Clean 2x2 Photo Mosaic */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {pillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="relative h-44 sm:h-48 overflow-hidden rounded-lg bg-dark-bg group"
                >
                  <img
                    src={pillar.image}
                    alt={pillar.label}
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-dark-base/45 flex items-center justify-center">
                    <span className="text-sm sm:text-base font-bold text-white tracking-wide">
                      {pillar.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full-Width Soft Gray Section: Board of Directors & Leadership */}
      <div data-aos="fade-up">
        <LeadershipSection />
      </div>

      {/* 3. Full-Width Dark Slate/Blue Section: Our Journey Through the Years */}
      <div data-aos="fade-up">
        <JourneyTimeline />
      </div>

      {/* 4. Full-Width Crisp White Section: What We Stand For (Editorial Stories) */}
      <div data-aos="fade-up">
        <ValuesStories />
      </div>

      {/* 5. Full-Width Soft Slate Section: Noida Innovation Hub */}
      <div data-aos="fade-up">
        <OfficeLocation />
      </div>

      {/* 6. Full-Width Midnight Black Section: Executive Consultation CTA */}
      <div data-aos="fade-up">
        <CTASection
          title="Looking to Collaborate With Our Leadership & Engineering Team?"
          subtitle="Speak with Director Manish Tyagi and our enterprise architecture panel to discuss your digital transformation roadmap."
          buttonText="Start Executive Discussion"
          buttonLink="/enquiry"
        />
      </div>
    </main>
  );
}
