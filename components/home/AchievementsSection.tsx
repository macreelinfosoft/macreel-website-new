import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";

export function AchievementsSection() {
  const verifiedStats = [
    {
      value: "12+",
      label: "Years of Engineering",
      detail: "Continuous delivery since 2011",
      icon: "shield",
    },
    {
      value: "650+",
      label: "Completed Projects",
      detail: "Enterprise, web & mobile systems",
      icon: "software",
    },
    {
      value: "320+",
      label: "Global Clients",
      detail: "India, UAE, North America & Europe",
      icon: "globe",
    },
    {
      value: "98%",
      label: "Client Retention",
      detail: "Audited on-time milestone SLA",
      icon: "check",
    },
    {
      value: "50+",
      label: "In-House Engineers",
      detail: "Full-time developers & architects",
      icon: "users",
    },
    {
      value: "ISO 9001",
      label: "Quality Certified",
      detail: "Standardized SDLC & code review",
      icon: "star",
    },
  ];

  return (
    <section className="py-20 bg-soft-grid border-y border-primary-border/60 text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Summary */}
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              {"Verified Performance & Milestones"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-slate-900">
              Proven Track Record Built Over{" "}
              <span className="text-primary">12+ Years.</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every metric is backed by over a decade of enterprise software deliveries, long-standing client relationships, and audited engineering quality.
            </p>

                  <div className="pt-4 border-t border-slate-200/80 space-y-3">
                    <p className="text-xs text-slate-500">
                      Registered Enterprise:{" "}
                      <strong className="text-slate-900">Macreel Infosoft Pvt. Ltd.</strong>{" "}
                      • Sector 63, Noida (UP)
                    </p>
                    <Link
                      href="/about"
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-primary hover:text-primary-hover transition-colors"
                    >
                      Read Our Full Corporate Story
                      <Icon name="arrow-right" size={14} />
                    </Link>
                  </div>
          </div>

              {/* Right 3x2 Top-Ruled Milestones Grid */}
              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-10">
                {verifiedStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="border-t-2 border-primary-border hover:border-primary pt-5 transition-colors group"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl sm:text-3xl font-black font-mono text-slate-900 group-hover:text-primary transition-colors">
                        {stat.value}
                      </span>
                      <span className="text-primary/80 group-hover:text-primary transition-colors">
                        <Icon name={stat.icon} size={20} strokeWidth={1.75} />
                      </span>
                    </div>
                    <div className="text-sm font-bold text-slate-900">
                      {stat.label}
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {stat.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        );
}

        export default AchievementsSection;
