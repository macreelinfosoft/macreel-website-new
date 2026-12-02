import React from "react";
import { companyInfo } from "@/data/company";
import { Icon } from "@/components/icons";

export function StatsSection() {
  const statIcons = ["calendar", "rocket", "star", "users"];

  return (
    <section className="py-16 bg-dark-bg text-white relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 bg-tech-grid opacity-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {companyInfo.stats.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-slate-800/40 border border-slate-700/60 backdrop-blur-xs flex flex-col items-center justify-center hover:border-slate-600 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary-soft flex items-center justify-center mb-3">
                <Icon name={statIcons[index % statIcons.length]} size={20} />
              </div>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary-soft via-primary-muted to-primary-light">
                {item.value}
              </div>
              <div className="mt-2 text-xs sm:text-sm font-semibold text-slate-300">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
