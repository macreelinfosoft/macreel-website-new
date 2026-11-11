import React from "react";
import { directorsData } from "@/data/about";

export function LeadershipSection() {
  return (
    <section id="leadership" className="w-full py-20 lg:py-24 bg-slate-100/70 border-b border-slate-200/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-800 border border-blue-200 mb-3.5">
            Board of Directors & Governance
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Visionary Leadership Driving Enterprise Excellence
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Our company is guided by leaders who honed their craft at premier global institutions—including HCL Technologies and Bank of America—uniting corporate governance, deep architectural rigor, and uncompromising integrity.
          </p>
        </div>

        {/* Directors Spotlights (Editorial Split Layouts - No nested card boxes) */}
        <div className="space-y-24">
          {directorsData.map((director, idx) => (
            <div
              key={director.name}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${idx % 2 === 1 ? "lg:grid-flow-dense" : ""
                }`}
            >
              {/* Director Portrait Column */}
              <div
                className={`lg:col-span-5 relative ${idx % 2 === 1 ? "lg:col-start-8" : ""
                  }`}
              >
                <div className="relative">
                  {/* Visual Background Accent Shadow */}
                  {/* <div
                    className={`absolute -inset-4 rounded-3xl opacity-20 blur-xl ${idx === 0 ? "bg-blue-600" : "bg-indigo-600"
                      }`}
                  /> */}

                  {/* Primary Portrait Image */}
                  <div className="relative rounded-3xl overflow-hidden  border-4 border-white bg-blue-100">
                    <img
                      src={director.image}
                      alt={director.name}
                      className="w-full h-[420px] sm:h-[480px] object-cover hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

                    {/* Floating Bottom Stamp on Image */}
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xl font-black">{director.name}</div>
                          <div className="text-xs font-semibold text-blue-300">
                            {director.role}
                          </div>
                        </div>
                        <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white">
                          Director
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Director Editorial Profile Column */}
              <div
                className={`lg:col-span-7 space-y-6 ${idx % 2 === 1 ? "lg:col-start-1" : ""
                  }`}
              >
                {/* Credentials Ribbon */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-blue-600 text-white shadow-xs">
                    {director.degree}
                  </span>
                  <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-slate-900 text-white shadow-xs">
                    {director.experience}
                  </span>
                  <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    {director.formerCompany}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium text-slate-700 bg-white border border-slate-300">
                    Roots: {director.location}
                  </span>
                </div>

                <div>
                  <h3 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                    {director.name}
                  </h3>
                  <p className="text-sm font-bold text-blue-600 mt-1">
                    {director.role} • Macreel Infosoft Pvt. Ltd.
                  </p>
                </div>

                <p className="text-base text-slate-700 leading-relaxed font-normal">
                  {director.bio}
                </p>

                {/* Director Quote Banner */}
                <div className="p-6 relative">
                  <span className="text-4xl text-blue-500 font-serif leading-none block mb-1">
                    &ldquo;
                  </span>
                  <p className="text-sm sm:text-base text-slate-800 italic leading-relaxed font-medium">
                    {director.quote}
                  </p>
                </div>

                {/* Specialties / Core Focus */}
                <div className="pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
                    Leadership & Technical Oversight
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {director.specialties.map((spec, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-white text-slate-800 border border-slate-200 shadow-2xs"
                      >
                        ✓ {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LeadershipSection;
