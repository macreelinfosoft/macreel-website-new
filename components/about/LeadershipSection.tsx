import React from "react";
import { advisersTeam, directorMessages } from "@/data/about";

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="w-full py-20 bg-slate-50 border-b border-slate-200/80 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Director's Messages */}
        <div id="director-message" className="scroll-mt-24 space-y-10">
          {directorMessages.map((director, idx) => (
            <div
              key={director.name}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-10 shadow-sm ${
                idx % 2 === 1 ? "lg:grid-flow-dense" : ""
              }`}
            >
              <div
                className={`lg:col-span-4 ${
                  idx % 2 === 1 ? "lg:col-start-9" : ""
                }`}
              >
                <div className="overflow-hidden rounded-xl bg-slate-100">
                  <img
                    src={director.image}
                    alt={director.name}
                    className="w-full h-[320px] sm:h-[360px] object-cover object-top"
                  />
                </div>
              </div>

              <div
                className={`lg:col-span-8 space-y-4 ${
                  idx % 2 === 1 ? "lg:col-start-1" : ""
                }`}
              >
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  Director&apos;s Message
                </p>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    {director.name}
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">
                    {director.role}
                  </p>
                </div>

                <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                  {director.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Meet Our Advisers / Team */}
        <div id="team" className="scroll-mt-24">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
              Leadership &amp; Team
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Meet Our Advisers
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Our team comprises talented individuals who bring their expertise and creativity to every project—from experienced developers and designers to strategic marketers and project managers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {advisersTeam.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="h-72 bg-slate-100 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="text-base font-bold text-slate-900">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary mt-1">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default LeadershipSection;
