import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";

export function AchievementsSection() {
  const verifiedStats = [
    {
      value: "12+",
      label: "Years of Engineering",
      detail: "Delivering business systems continuously since 2011",
      icon: "shield",
    },
    {
      value: "650+",
      label: "Completed Projects",
      detail: "Enterprise software, web applications, and mobile apps",
      icon: "software",
    },
    {
      value: "320+",
      label: "Global Clients Served",
      detail: "Across India, UAE, North America, and Europe",
      icon: "globe",
    },
    {
      value: "98%",
      label: "Client Retention & SLA",
      detail: "Consistently audited on-time milestone delivery",
      icon: "check",
    },
    {
      value: "50+",
      label: "Full-Time Engineers",
      detail: "100% in-house software developers and architects",
      icon: "users",
    },
    {
      value: "ISO 9001",
      label: "Quality Certified",
      detail: "Standardized SDLC, code review, and data privacy",
      icon: "star",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-400/30 mb-3">
            Verified Performance & Milestones
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
            Proven Track Record Built Over 12+ Years.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            We don’t rely on inflated claims. Every metric below is backed by 12+ years of enterprise software deliveries, long-standing client relationships, and verified delivery audits.
          </p>
        </div>

        {/* 6-Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {verifiedStats.map((stat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/40 backdrop-blur-xs transition-all hover:bg-white/[0.08] group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="text-3xl sm:text-4xl font-black text-white font-mono group-hover:text-blue-400 transition-colors">
                  {stat.value}
                </div>
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center">
                  <Icon name={stat.icon} size={20} />
                </div>
              </div>
              <h3 className="text-base font-bold text-white mb-1">
                {stat.label}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Trust Badges Strip */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Official Registered Enterprise: Macreel Infosoft Pvt. Ltd.</span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <span>Corporate Head Office: Sector 63, Noida (UP), India</span>
            <Link href="/about" className="text-blue-400 hover:underline font-semibold flex items-center gap-1">
              Read Our Full Corporate Story
              <Icon name="arrow-right" size={12} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AchievementsSection;

