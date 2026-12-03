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
    "Learn about Macreel Infosoft Pvt. Ltd., a leading custom software development, website design, mobile app, and digital marketing company in Noida, Delhi-NCR.",
};

export default function AboutPage() {
  const pillars = [
    {
      label: "Custom Software",
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
    },
    {
      label: "Web Development",
      image:
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80",
    },
    {
      label: "Mobile Apps",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80",
    },
    {
      label: "Digital Marketing",
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Full-Width Banner Header */}
      <section className="w-full bg-soft-grid text-foreground py-12 sm:py-14 border-b border-primary-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Noida • Delhi-NCR
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
            About Macreel Infosoft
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
                Macreel Infosoft Pvt. Ltd. —{" "}
                <span className="text-primary">12+ Years of IT Excellence.</span>
              </h2>

              <p className="text-base text-slate-600 leading-relaxed">
                <strong className="text-slate-900 font-semibold">
                  Macreel Infosoft Pvt. Ltd.
                </strong>{" "}
                is a top IT services and custom software development company in Noida, Delhi NCR, India, with a diversified portfolio across Website Design &amp; Development, Software Development, Mobile App Development, and Digital Marketing.
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Known for over a decade for building engaging UI designs and scalable custom software solutions, our team uses modern technologies to ensure swift, responsive, and reliable project delivery backed by dedicated post-launch support.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <a
                  href="#director-message"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-xs sm:text-sm text-white bg-primary hover:bg-primary-hover transition-colors"
                >
                  Director&apos;s Message &amp; Team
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

      {/* 2. Director's Message & Meet Our Advisers */}
      <div data-aos="fade-up">
        <LeadershipSection />
      </div>

      {/* 3. Why Macreel Infosoft (6 Core Strengths) */}
      <div data-aos="fade-up">
        <JourneyTimeline />
      </div>

      {/* 4. Our Vision & Mission */}
      <div data-aos="fade-up">
        <ValuesStories />
      </div>

      {/* 5. Corporate Office Location */}
      <div data-aos="fade-up">
        <OfficeLocation />
      </div>

      {/* 6. Consultation CTA */}
      <div data-aos="fade-up">
        <CTASection
          title="Let's Build Your Software & Website!"
          subtitle="Connect with our team in Noida Sector 63 to discuss your custom software, web development, mobile app, or digital marketing goals."
          buttonText="Contact Us"
          buttonLink="/contact"
        />
      </div>
    </main>
  );
}
