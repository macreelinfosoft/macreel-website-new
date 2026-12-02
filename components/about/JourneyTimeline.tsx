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
    <section className="w-full py-20 sm:py-24 bg-primary-light/50 border-y border-primary-border/60 text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
            Milestones &amp; Heritage
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-slate-900">
            Our Journey Through the Years
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            From our founding in Delhi-NCR in 2011 to becoming an ISO 9001:2015 certified software development partner trusted by 320+ organizations worldwide.
          </p>
        </div>

        {/* Divider-Separated Metrics Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-5 border border-slate-200 bg-white rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-slate-200 mb-16">
          {verifiedStats.map((stat, idx) => (
            <div
              key={idx}
              className={`py-6 px-4 lg:px-6 text-center ${idx === 4 ? "col-span-2 lg:col-span-1" : ""
                }`}
            >
              <div className="text-3xl sm:text-4xl font-black font-mono text-primary">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-slate-900 mt-1.5">
                {stat.label}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">{stat.detail}</div>
            </div>
          ))}
        </div>

        {/* Clean Editorial Timeline */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-xs font-bold text-center text-primary mb-10 tracking-widest uppercase">
            Chronological Growth &amp; Evolution
          </h3>

          <div className="space-y-8 relative before:absolute before:inset-0 before:left-4 sm:before:left-1/2 before:w-px before:bg-slate-300 before:-translate-x-1/2">
            {companyTimeline.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center ${isEven ? "sm:flex-row-reverse" : ""
                    }`}
                >
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary ring-4 ring-white z-10" />

                  <div
                    className={`ml-10 sm:ml-0 sm:w-1/2 ${isEven ? "sm:pl-10 text-left" : "sm:pr-10 sm:text-right text-left"
                      }`}
                  >
                    <div className="border-t border-slate-200 pt-4">
                      <div
                        className={`flex items-center gap-2.5 mb-1 ${isEven ? "justify-start" : "sm:justify-end justify-start"
                          }`}
                      >
                        <span className="font-mono text-sm font-bold text-primary">
                          {item.year}
                        </span>
                        {item.metric && (
                          <span className="text-[11px] font-semibold text-slate-500">
                            • {item.metric}
                          </span>
                        )}
                      </div>
                      <h4 className="text-base font-bold text-slate-900">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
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
    </section>
  );
}

export default JourneyTimeline;
