import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/common/SectionHeading";
import { industryDomains } from "@/data/home";

export function IndustryDomains() {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Domain Expertise"
          title="Industries We Engineer Solutions For"
          subtitle="Over 12+ years, we have built domain-specific enterprise software tailored to regulatory, operational, and user requirements across key sectors."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industryDomains.map((domain, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-blue-300 transition-all duration-300 overflow-hidden flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                {/* Visual Industry Photo Header */}
                <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                  <img
                    src={domain.image}
                    alt={domain.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                  {/* Icon on Image */}
                  <div className="absolute top-3 left-3">
                    <div className="w-10 h-10 rounded-xl bg-white/95 backdrop-blur-md text-blue-600 flex items-center justify-center shadow-md">
                      <Icon name={domain.iconName} size={20} />
                    </div>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                      {domain.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {domain.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      Key Systems Engineered
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {domain.solutions.map((sol, sIdx) => (
                        <span
                          key={sIdx}
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700"
                        >
                          {sol}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  href={`/enquiry?service=${encodeURIComponent(domain.name)}`}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-all"
                >
                  Consult for {domain.name}
                  <Icon name="arrow-right" size={13} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/enquiry"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-slate-800 bg-white hover:bg-slate-100 border border-slate-200 shadow-xs transition-all"
          >
            Looking for a Domain-Specific Solution? Connect With Us
            <Icon name="arrow-right" size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default IndustryDomains;
