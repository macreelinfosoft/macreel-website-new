import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/common/CTASection";
import { technologiesData, techCategoryLabels } from "@/data/technologies";
import { TechCategory } from "@/types/technologies";

export const metadata: Metadata = {
  title: "Technologies & Engineering Stack | Macreel Infosoft",
  description:
    "Explore Macreel Infosoft's technology stack: HTML/CSS/JS/jQuery, .NET & C#, React.js, React Native, Angular, Ionic, Android & iOS, Node.js, MongoDB, MERN Stack, and MEAN Stack.",
};

const categoryKeys: TechCategory[] = [
  "fullstack",
  "frontend",
  "backend",
  "mobile",
  "database",
];

export default function TechnologiesPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: "Technologies" }]} />

        <div className="pt-6 pb-12">
          <SectionHeading
            badge="Engineering Capabilities"
            title="Our Technology Stack & Ecosystem"
            subtitle="Macreel Infosoft builds resilient, enterprise-scale software using industry-proven stacks: from .NET & C# and MERN/MEAN full-stack to React, Angular, Ionic, and mobile native apps."
          />
        </div>

        {/* Grouped by categories */}
        <div className="space-y-16">
          {categoryKeys.map((catKey) => {
            const items = technologiesData.filter((t) => t.category === catKey);
            if (items.length === 0) return null;
            return (
              <section key={catKey} className="space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-200/80 pb-4">
                  <span className="w-3 h-3 rounded-full bg-blue-600" />
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                    {techCategoryLabels[catKey]}
                  </h2>
                  <span className="text-xs text-slate-500 font-semibold bg-slate-200/80 px-2.5 py-0.5 rounded-full">
                    {items.length} Technologies
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((tech) => (
                    <div
                      key={tech.id}
                      className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col justify-between group hover:-translate-y-1"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                            <Icon name={tech.iconName} size={20} />
                          </div>
                          <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                            {tech.proficiencyLevel}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                          <Link href={`/technologies/${tech.slug}`}>
                            {tech.name}
                          </Link>
                        </h3>

                        <p className="text-xs text-blue-600 font-semibold mt-0.5">
                          {tech.tagline}
                        </p>

                        <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                          {tech.description}
                        </p>

                        {/* Key Features */}
                        <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                          {tech.keyFeatures.slice(0, 3).map((feat, idx) => (
                            <div
                              key={idx}
                              className="flex items-start gap-1.5 text-[11px] text-slate-600"
                            >
                              <Icon
                                name="check"
                                size={12}
                                className="text-emerald-500 shrink-0 mt-0.5"
                              />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                        <Link
                          href={`/technologies/${tech.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700"
                        >
                          Deep Dive {tech.name}
                          <Icon name="arrow-right" size={14} />
                        </Link>
                        <Link
                          href="/enquiry"
                          className="text-[11px] font-semibold text-slate-500 hover:text-blue-600"
                        >
                          Enquire
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <CTASection
          title="Need Architecture Advisory on Your Tech Stack?"
          subtitle="Our engineering leads will evaluate your product requirements and recommend the optimal technology stack."
          buttonText="Start Project Enquiry"
          buttonLink="/enquiry"
        />
      </div>
    </main>
  );
}
