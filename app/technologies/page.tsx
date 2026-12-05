import React from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/common/CTASection";
import { TechnologiesCatalogClient } from "@/components/technologies/TechnologiesCatalogClient";

export const metadata: Metadata = {
  title: "Technologies & Engineering Stack | Macreel Infosoft",
  description:
    "Explore Macreel Infosoft's technology stack: HTML/CSS/JS/jQuery, .NET & C#, React.js, React Native, Angular, Ionic, Android & iOS, Node.js, MongoDB, MySQL, PostgreSQL, MERN Stack, and MEAN Stack.",
};

export default function TechnologiesPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Full-Width Dark Banner Header */}
      <section className="w-full bg-soft-grid text-foreground py-12 sm:py-14 border-b border-primary-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Engineering Capabilities
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
            Our Technology Stack
          </h1>
          <div className="w-12 h-0.5 bg-primary mx-auto mt-4" />
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed">
            Macreel Infosoft builds resilient, enterprise-scale software using industry-proven stacks: from .NET &amp; C# and MERN/MEAN full-stack to React, Angular, Ionic, and native mobile apps.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
        <Breadcrumb items={[{ label: "Technologies" }]} />
        <TechnologiesCatalogClient />
      </div>

      <CTASection
        title="Need Architecture Advisory on Your Tech Stack?"
        subtitle="Our engineering leads will evaluate your product requirements and recommend the optimal technology stack."
        buttonText="Start Project Enquiry"
        buttonLink="/enquiry"
      />
    </main>
  );
}
