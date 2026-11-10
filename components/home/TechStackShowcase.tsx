"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/common/SectionHeading";
import { technologiesData, techCategoryLabels } from "@/data/technologies";
import { TechCategory } from "@/types/technologies";

const categories: TechCategory[] = [
  "fullstack",
  "frontend",
  "backend",
  "mobile",
  "database",
];

export function TechStackShowcase() {
  const [activeCategory, setActiveCategory] = useState<TechCategory>("fullstack");

  const filteredTech = technologiesData.filter(
    (item) => item.category === activeCategory
  );

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Core Technology Stack"
          title="Engineered With Modern Enterprise Stacks"
          subtitle="Explore the technologies powering Macreel Infosoft's digital solutions, from MERN & MEAN full-stack architectures to .NET/C#, React, Angular, Ionic, and mobile platforms."
        />

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${activeCategory === category
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
            >
              {techCategoryLabels[category]}
            </button>
          ))}
        </div>

        {/* Technology Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTech.map((tech) => (
            <div
              key={tech.id}
              className="p-6 rounded-2xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-lg transition-all duration-200 flex flex-col justify-between group"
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
                  <Link href={`/technologies/${tech.slug}`}>{tech.name}</Link>
                </h3>
                <p className="text-xs text-blue-600 font-medium mt-0.5">
                  {tech.tagline}
                </p>

                <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                  {tech.description}
                </p>

                {/* Popular Use Cases */}
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
                    Popular Use Cases
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {tech.popularUseCases.slice(0, 3).map((uc, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-slate-50 border border-slate-200/80 text-slate-700 px-2 py-0.5 rounded"
                      >
                        {uc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href={`/technologies/${tech.slug}`}
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 group/btn"
                >
                  Explore {tech.name}
                  <Icon
                    name="arrow-right"
                    size={14}
                    className="group-hover/btn:translate-x-1 transition-transform"
                  />
                </Link>
                <Link
                  href="/enquiry"
                  className="text-[11px] font-semibold text-slate-500 hover:text-blue-600"
                >
                  Inquire Now
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center flex flex-wrap justify-center gap-3">
          <Link
            href="/technologies"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 shadow-xs transition-all"
          >
            Explore Complete Tech Stack (11 Technologies)
            <Icon name="arrow-right" size={16} />
          </Link>
          <Link
            href="/enquiry"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-xs transition-all"
          >
            Request Tech Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
