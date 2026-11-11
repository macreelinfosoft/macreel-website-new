import React from "react";
import { companyTimeline } from "@/data/about";

export function JourneyTimeline() {
  const verifiedStats = [
    { value: "12+", label: "Years in IT", detail: "Continuous delivery since 2011" },
    { value: "650+", label: "Completed Projects", detail: "Custom Software, Web & Mobile" },
    { value: "320+", label: "Global Clients", detail: "India, UAE, US & Europe" },
    { value: "50+", label: "In-House Engineers", detail: "Full-Time Developers & Leads" },
    { value: "98%", label: "Client Retention", detail: "Predictable Delivery SLA" },
  ];

  return (
    <section className="w-full py-24 bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 text-white relative overflow-hidden">
      {/* Decorative architectural background graphics & ambient glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-950/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-white/15 text-white backdrop-blur-md border border-white/25 mb-4">
            Milestones & Heritage
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Our Journey Through the Years
          </h2>
          <p className="mt-4 text-base sm:text-lg text-blue-100 leading-relaxed font-light">
            From our founding in Delhi-NCR in 2011 to becoming an ISO 9001:2015 certified software development powerhouse trusted by 320+ organizations worldwide.
          </p>
        </div>

        {/* Full-Bleed Signature Numbers Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 mb-20">
          {verifiedStats.map((stat, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-center transition-all hover:bg-white/15 ${
                idx === 4 ? "col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="text-3xl sm:text-5xl font-black font-mono tracking-tight text-white">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-blue-100 mt-2">
                {stat.label}
              </div>
              <div className="text-xs text-blue-200/80 mt-1">
                {stat.detail}
              </div>
            </div>
          ))}
        </div>

        {/* Editorial Timeline Flow (No nested cards - clean flowing milestones) */}
        <div className="max-w-4xl mx-auto">
          <div className="border-t border-white/20 pt-12">
            <h3 className="text-xl font-bold text-center text-blue-100 mb-12 tracking-wide uppercase text-xs">
              Chronological Growth & Evolution
            </h3>

            <div className="space-y-8 relative before:absolute before:inset-0 before:left-4 sm:before:left-1/2 before:w-0.5 before:bg-white/25 before:-translate-x-1/2">
              {companyTimeline.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div
                    key={idx}
                    className={`relative flex flex-col sm:flex-row items-start sm:items-center ${
                      isEven ? "sm:flex-row-reverse" : ""
                    } group`}
                  >
                    {/* Center Node Indicator */}
                    <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white text-blue-700 flex items-center justify-center font-bold text-xs shadow-lg ring-4 ring-blue-500/50 z-10">
                      •
                    </div>

                    {/* Content Block */}
                    <div
                      className={`ml-12 sm:ml-0 sm:w-1/2 ${
                        isEven ? "sm:pl-10 text-left" : "sm:pr-10 sm:text-right text-left"
                      }`}
                    >
                      <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 hover:border-white/35 transition-all">
                        <div className={`flex items-center gap-2 mb-1.5 ${isEven ? "justify-start" : "sm:justify-end justify-start"}`}>
                          <span className="font-mono text-sm font-black text-amber-300">
                            {item.year}
                          </span>
                          {item.metric && (
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-white/20 text-white">
                              {item.metric}
                            </span>
                          )}
                        </div>
                        <h4 className="text-lg font-bold text-white">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-xs sm:text-sm text-blue-100/90 leading-relaxed font-light">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default JourneyTimeline;
