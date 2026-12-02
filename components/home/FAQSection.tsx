"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/common/SectionHeading";
import { homeFAQItems } from "@/data/home";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Frequently Asked Questions"
          title="Common Questions About Our Services & Engagements"
          subtitle="Direct, transparent answers regarding our intellectual property ownership, NDA policies, sprint deliverables, and post-launch SLAs."
        />

        <div className="mt-12 border-y border-slate-200 divide-y divide-slate-200">
          {homeFAQItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  className="w-full text-left py-5 flex items-center justify-between gap-4 hover:text-primary transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-sm sm:text-base text-slate-900 pr-2">
                    {item.question}
                  </span>
                  <Icon
                    name="chevron-down"
                    size={18}
                    className={`text-slate-500 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180 text-primary" : ""
                      }`}
                  />
                </button>

                {isOpen && (
                  <div className="pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    <p>{item.answer}</p>
                    <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {item.category}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/enquiry"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-primary-hover hover:underline"
          >
            Have a specific architecture question? Ask our solutions architect
            <Icon name="arrow-right" size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
