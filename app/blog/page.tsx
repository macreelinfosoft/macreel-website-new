import React from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/common/CTASection";
import { BlogListClient } from "@/components/blog/BlogListClient";

export const metadata: Metadata = {
  title: "Blog | Macreel Infosoft",
  description:
    "Articles and insights from Macreel Infosoft on website development, custom software, ERP solutions, and digital marketing.",
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Banner Header */}
      <section className="w-full bg-soft-grid text-foreground py-12 sm:py-14 border-b border-primary-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Insights &amp; Updates
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
            Our Blog
          </h1>
          <div className="w-12 h-0.5 bg-primary mx-auto mt-4" />
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed">
            Articles from Macreel Infosoft on website development, custom software, ERP platforms, and digital marketing growth strategies.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
        <Breadcrumb items={[{ label: "Blog" }]} />
        <BlogListClient />
      </div>

      <CTASection
        title="Ready to Build Your Enterprise Digital Solution?"
        subtitle="Connect directly with our senior software architects to review your technical specifications under NDA."
        buttonText="Request Project Proposal"
        buttonLink="/enquiry"
      />
    </main>
  );
}
