"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { technologiesData, techCategoryLabels } from "@/data/technologies";
import { TechCategory } from "@/types/technologies";

const categoryTabs: { key: "all" | TechCategory; label: string }[] = [
  { key: "all", label: "All Technologies" },
  { key: "fullstack", label: techCategoryLabels.fullstack },
  { key: "frontend", label: techCategoryLabels.frontend },
  { key: "backend", label: techCategoryLabels.backend },
  { key: "mobile", label: techCategoryLabels.mobile },
  { key: "database", label: techCategoryLabels.database },
];

export function TechnologiesCatalogClient() {
  const [activeCategory, setActiveCategory] = useState<"all" | TechCategory>("all");

  const filteredTechnologies =
    activeCategory === "all"
      ? technologiesData
      : technologiesData.filter((t) => t.category === activeCategory);

  return (
    <div className="mt-8">
      {/* Clean Horizontal Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4 mb-10">
        {categoryTabs.map((tab) => {
          const isActive = activeCategory === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveCategory(tab.key)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                isActive
                  ? "bg-primary text-white"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Clean Hairline Grid (Consistent with Services Section) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200 bg-white">
        {filteredTechnologies.map((tech) => (
          <div
            key={tech.id}
            className="p-8 border-r border-b border-slate-200 flex flex-col justify-between group hover:bg-slate-50/70 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-lg bg-primary-light text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                  <Icon name={tech.iconName} size={22} />
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {tech.categoryLabel}
                </span>
              </div>

              <h2 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">
                <Link href={`/technologies/${tech.slug}`}>{tech.name}</Link>
              </h2>

              <p className="mt-1 text-xs font-semibold text-primary">
                {tech.tagline}
              </p>

              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {tech.description}
              </p>

              <ul className="mt-5 space-y-2 text-xs text-slate-600">
                {tech.keyFeatures.slice(0, 3).map((feat, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2">
                    <Icon
                      name="check"
                      size={14}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <Link
                href={`/technologies/${tech.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary-hover"
              >
                Explore Stack Details
                <Icon name="arrow-right" size={14} />
              </Link>
              <Link
                href={`/enquiry?service=${encodeURIComponent(tech.name)}`}
                className="text-xs font-semibold text-slate-500 hover:text-slate-900"
              >
                Enquire
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
