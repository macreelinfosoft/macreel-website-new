import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";

export function AchievementsSection() {
  const verifiedStats = [
    { value: "12+", label: "Years of Engineering", detail: "Continuous delivery since 2011" },
    { value: "650+", label: "Completed Projects", detail: "Enterprise, web & mobile systems" },
    { value: "320+", label: "Global Clients", detail: "India, UAE, North America & Europe" },
    { value: "98%", label: "Client Retention", detail: "Audited on-time milestone SLA" },
    { value: "50+", label: "In-House Engineers", detail: "Full-time developers & architects" },
    { value: "ISO 9001", label: "Quality Certified", detail: "Standardized SDLC & code review" },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-3">
            Verified Performance &amp; Milestones
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Proven Track Record Built Over 12+ Years.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            Every metric below is backed by 12+ years of enterprise software deliveries, long-standing client relationships, and verified delivery audits.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border-y border-white/15 divide-y md:divide-y-0 md:divide-x divide-white/15">
          {verifiedStats.map((stat, idx) => (
            <div key={idx} className="py-6 md:px-5 first:md:pl-0 last:md:pr-0">
              <div className="text-3xl sm:text-4xl font-black font-mono text-white">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-blue-300 mt-2">
                {stat.label}
              </div>
              <div className="text-xs text-slate-400 mt-1 leading-relaxed">
                {stat.detail}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <span>
            Official Registered Enterprise: <strong className="text-slate-200">Macreel Infosoft Pvt. Ltd.</strong> • Sector 63, Noida (UP)
          </span>
          <Link
            href="/about"
            className="text-blue-400 hover:text-blue-300 font-semibold inline-flex items-center gap-1"
          >
            Read Our Full Corporate Story
            <Icon name="arrow-right" size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default AchievementsSection;
