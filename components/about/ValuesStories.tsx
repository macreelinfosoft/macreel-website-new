import React from "react";
import { Icon } from "@/components/icons";
import { companyValuesStories } from "@/data/about";

export function ValuesStories() {
  return (
    <section className="w-full py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200 mb-3.5">
            Engineering Culture & Philosophy
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            What We Stand For & How We Build
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            We believe enduring software isn’t built on hype or fleeting trends. It is forged through engineering discipline, radical transparency, and treating every client’s operational mission as our own.
          </p>
        </div>

        {/* Magazine-Style Alternating Editorial Stories (No Cards) */}
        <div className="space-y-24">
          {companyValuesStories.map((story, idx) => (
            <div
              key={story.number}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
                idx % 2 === 1 ? "lg:grid-flow-dense" : ""
              }`}
            >
              {/* Photo Column */}
              <div
                className={`lg:col-span-6 relative ${idx % 2 === 1 ? "lg:col-start-7" : ""
                  }`}
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/90 group bg-slate-900">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-84 sm:h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                  <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-white/60 shadow-lg">
                    <span className="text-sm font-bold text-slate-900 block">
                      {story.tagline}
                    </span>
                    <span className="text-xs text-blue-600 font-semibold mt-0.5 block">
                      Macreel Cultural Pillar {story.number}
                    </span>
                  </div>
                </div>
              </div>

              {/* Narrative Editorial Column */}
              <div
                className={`lg:col-span-6 space-y-6 ${
                  idx % 2 === 1 ? "lg:col-start-1" : ""
                }`}
              >
                <div className="inline-flex items-center gap-2">
                  <span className="px-3 py-1 rounded-lg text-xs font-mono font-black text-blue-700 bg-blue-100 border border-blue-200">
                    Pillar {story.number}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Core Operational Value
                  </span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                  {story.title}
                </h3>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                  {story.description}
                </p>

                <div className="space-y-3 pt-2">
                  {story.bulletPoints.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-3 text-sm text-slate-700">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon name="check" size={12} />
                      </div>
                      <span className="font-medium leading-relaxed">{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ValuesStories;
