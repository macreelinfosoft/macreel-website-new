import React from "react";
import { Icon } from "@/components/icons";
import { companyValuesStories } from "@/data/about";

export function ValuesStories() {
  return (
    <section className="w-full py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">
            Engineering Culture &amp; Philosophy
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            What We Stand For &amp; How We Build
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            We believe enduring software is forged through engineering discipline, radical transparency, and treating every client&apos;s operational mission as our own.
          </p>
        </div>

        <div className="space-y-20">
          {companyValuesStories.map((story, idx) => (
            <div
              key={story.number}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${
                idx % 2 === 1 ? "lg:grid-flow-dense" : ""
              }`}
            >
              <div
                className={`lg:col-span-6 ${
                  idx % 2 === 1 ? "lg:col-start-7" : ""
                }`}
              >
                <div className="overflow-hidden rounded-xl bg-slate-100">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-72 sm:h-88 object-cover"
                  />
                </div>
              </div>

              <div
                className={`lg:col-span-6 space-y-5 ${
                  idx % 2 === 1 ? "lg:col-start-1" : ""
                }`}
              >
                <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                  Pillar {story.number} • {story.tagline}
                </p>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  {story.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {story.description}
                </p>

                <ul className="space-y-2.5 pt-2 border-t border-slate-200">
                  {story.bulletPoints.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Icon name="check" size={16} className="text-blue-600 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ValuesStories;
