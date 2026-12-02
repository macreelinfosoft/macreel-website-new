import React from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/common/CTASection";
import { PortfolioGalleryClient } from "@/components/portfolio/PortfolioGalleryClient";

export const metadata: Metadata = {
  title: "Portfolio & Delivered Projects | Macreel Infosoft",
  description:
    "Explore custom websites, enterprise portals, healthcare platforms, and travel booking applications engineered by Macreel Infosoft.",
};

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Full-Width Dark Banner Header */}
      <section className="w-full bg-primary-light/70 text-foreground py-12 sm:py-14 border-b border-primary-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Selected Works
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
            Our Portfolio
          </h1>
          <div className="w-12 h-0.5 bg-primary mx-auto mt-4" />
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed">
            A curated showcase of web platforms, institutional portals, and custom digital systems delivered for our clients across education, healthcare, travel, and enterprise sectors.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
        <Breadcrumb items={[{ label: "Portfolio" }]} />
        <PortfolioGalleryClient />
      </div>

      <CTASection
        title="Ready to Build Your Next Digital Platform?"
        subtitle="Share your project goals with our engineering team and receive a tailored architecture and delivery roadmap."
        buttonText="Start Your Project"
        buttonLink="/enquiry"
      />
    </main>
  );
}
