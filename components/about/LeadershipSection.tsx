import React from "react";
import { directorsData } from "@/data/about";

export function LeadershipSection() {
  return (
    <section id="leadership" className="w-full py-20 bg-slate-50 border-b border-slate-200/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">
            Board of Directors &amp; Governance
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Visionary Leadership Driving Enterprise Excellence
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Our company is guided by leaders who honed their craft at premier global institutions—including HCL Technologies and Bank of America—uniting corporate governance, deep architectural rigor, and uncompromising integrity.
          </p>
        </div>

        <div className="space-y-20">
          {directorsData.map((director, idx) => (
            <div
              key={director.name}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${
                idx % 2 === 1 ? "lg:grid-flow-dense" : ""
              }`}
            >
              {/* Director Portrait */}
              <div
                className={`lg:col-span-5 ${
                  idx % 2 === 1 ? "lg:col-start-8" : ""
                }`}
              >
                <div className="overflow-hidden rounded-xl bg-slate-200">
                  <img
                    src={director.image}
                    alt={director.name}
                    className="w-full h-[380px] sm:h-[440px] object-cover"
                  />
                </div>
              </div>

              {/* Director Editorial Profile */}
              <div
                className={`lg:col-span-7 space-y-5 ${
                  idx % 2 === 1 ? "lg:col-start-1" : ""
                }`}
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    {director.role} • {director.experience}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                    {director.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    {director.degree} · {director.formerCompany} · {director.location}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {director.bio}
                </p>

                <blockquote className="border-l-2 border-blue-600 pl-5 py-1 text-sm sm:text-base text-slate-800 italic leading-relaxed">
                  &ldquo;{director.quote}&rdquo;
                </blockquote>

                <div className="pt-2 border-t border-slate-200">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                    Leadership &amp; Technical Oversight
                  </span>
                  <p className="text-xs sm:text-sm font-medium text-slate-700">
                    {director.specialties.join(" · ")}
                  </p>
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
