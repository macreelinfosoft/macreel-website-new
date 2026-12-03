import React from "react";
import { visionMissionData } from "@/data/about";

export function ValuesStories() {
  return (
    <section
      id="vision-mission"
      className="w-full py-20 bg-white border-b border-slate-200/80 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
            Purpose &amp; Direction
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Our Vision &amp; Mission
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Delivering innovative, scalable, and customer-centric IT solutions that help businesses thrive in the digital era.
          </p>
        </div>

        <div className="space-y-16">
          {visionMissionData.map((item, idx) => (
            <div
              key={item.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${
                idx % 2 === 1 ? "lg:grid-flow-dense" : ""
              }`}
            >
              <div
                className={`lg:col-span-5 ${
                  idx % 2 === 1 ? "lg:col-start-8" : ""
                }`}
              >
                <div className="overflow-hidden rounded-xl bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-72 sm:h-80 object-cover"
                  />
                </div>
              </div>

              <div
                className={`lg:col-span-7 space-y-4 ${
                  idx % 2 === 1 ? "lg:col-start-1" : ""
                }`}
              >
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  {item.tagline}
                </p>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  {item.title}
                </h3>

                <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {item.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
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
