import React from "react";
import { Icon } from "@/components/icons";

export function WhyChooseUs() {
  const points = [
    {
      icon: "shield",
      title: "Enterprise Quality & Security",
      desc: "Strict adherence to OWASP security guidelines, mandatory senior peer code reviews, and automated CI/CD pipeline tests before any staging push.",
    },
    {
      icon: "cpu",
      title: "Modern Tech Architectures",
      desc: "Future-proof architectures built with clean code, robust database modeling, decoupled frontends, and production-tested design patterns.",
    },
    {
      icon: "users",
      title: "Dedicated Senior Engineers",
      desc: "Experienced full-stack developers, mobile specialists, and DevOps architects assigned exclusively to your delivery roadmap.",
    },
    {
      icon: "star",
      title: "Agile & Transparent Sprints",
      desc: "Weekly sprint demos, real-time repository visibility, direct director access, and milestone billing without unexpected cost overruns.",
    },
  ];

  return (
    <section className="w-full py-24 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white relative overflow-hidden border-y border-slate-800">
      <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-400/30 mb-3.5">
            The Macreel Advantage
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Engineered for Reliability, Performance & Scale
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-light">
            We unite deep software engineering craft with disciplined agile governance to deliver mission-critical digital systems that withstand real-world enterprise load.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Visual Image Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80"
                alt="Macreel Architecture Planning"
                className="w-full h-84 sm:h-[460px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />

              {/* Floating Highlight Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-white/20 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                    <Icon name="check" size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">100% On-Time Milestone Velocity</div>
                    <div className="text-xs text-blue-200">ISO 9001:2015 audited delivery standards</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Points Grid Column - Glassmorphic Editorial Blocks */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {points.map((pt, idx) => (
              <div
                key={idx}
                className="bg-white/5 hover:bg-white/10 p-6 rounded-2xl border border-white/10 hover:border-blue-400/40 transition-all group backdrop-blur-xs"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-300 border border-blue-400/30 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Icon name={pt.icon} size={22} />
                </div>
                <h3 className="text-base font-bold text-white">{pt.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                  {pt.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
