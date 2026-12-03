import React from "react";
import { Icon } from "@/components/icons";
import { aboutHighlights } from "@/data/about";

export function JourneyTimeline() {
  return (
    <section className="w-full py-20 bg-soft-grid border-y border-primary-border/60 text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
            Why Macreel Infosoft
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-slate-900">
            What Sets Our IT Solutions Apart
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            With 12+ years of experience, we combine technical expertise, dedicated support, and scalable engineering to deliver reliable digital solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {aboutHighlights.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-xl border border-slate-200/80 p-6 shadow-sm hover:border-primary/40 transition-colors"
            >
              <div className="w-11 h-11 rounded-lg bg-primary-light text-primary flex items-center justify-center mb-4">
                <Icon name={item.icon} size={22} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default JourneyTimeline;
