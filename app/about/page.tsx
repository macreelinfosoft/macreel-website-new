import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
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
  return (
    <main className="min-h-screen bg-white">
      {/* 1. Full-Width Clean White Hero Section */}
      <section className="w-full bg-white border-b border-slate-200/80 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Editorial Headline & Narrative */}
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200">
                Software Development Company • Est. 2011 • Noida Sector 63
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                Engineering Enterprise Software on Principles of{" "}
                <span className="text-blue-600">Rigor, Quality & Trust.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                Founded in 2011 in Delhi-NCR, <strong className="text-slate-900 font-semibold">Macreel Infosoft Pvt. Ltd.</strong> is a specialized custom software development company headquartered in Noida Sector 63. Over 12+ years, we have designed, engineered, and delivered business software systems for 320+ enterprises and high-growth organizations.
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Guided by seasoned technology leadership from global IT firms including HCL Technologies and operations governance from Bank of America, we unite enterprise-grade discipline with agile software delivery.
              </p>

              <div className="pt-1 flex flex-wrap gap-3">
                <a
                  href="#leadership"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-xs sm:text-sm text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-all"
                >
                  Meet Our Directors
                  <Icon name="arrow-right" size={15} />
                </a>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-xs sm:text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-all"
                >
                  Explore Services
                </Link>
              </div>
            </div>

            {/* Right Column: Visual Composition with Trust Badge */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-md border border-slate-200 group bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
                  alt="Macreel Engineering Team Collaboration"
                  className="w-full h-72 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-white/95 backdrop-blur-md border border-white/60 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
                        <Icon name="shield" size={18} />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">12+ Years in IT Excellence</div>
                        <div className="text-[11px] text-slate-500">ISO 9001:2015 Certified Standards</div>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
                      Est. 2011
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full-Width Soft Gray Section: Board of Directors & Leadership */}
      <div data-aos="fade-up">
        <LeadershipSection />
      </div>

      {/* 3. Full-Width Bold Royal Blue Section: Our Journey Through the Years */}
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
