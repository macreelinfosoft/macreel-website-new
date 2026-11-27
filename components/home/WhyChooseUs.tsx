import React from "react";
import { Icon } from "@/components/icons";

export function WhyChooseUs() {
  const points = [
    {
      num: "01",
      icon: "shield",
      title: "Enterprise Quality & Security",
      desc: "Strict adherence to OWASP security guidelines, mandatory senior peer code reviews, and automated CI/CD pipeline tests before any staging push.",
    },
    {
      num: "02",
      icon: "cpu",
      title: "Modern Tech Architectures",
      desc: "Future-proof architectures built with clean code, robust database modeling, decoupled frontends, and production-tested design patterns.",
    },
    {
      num: "03",
      icon: "users",
      title: "Dedicated Senior Engineers",
      desc: "Experienced full-stack developers, mobile specialists, and solution architects assigned exclusively to your delivery roadmap.",
    },
    {
      num: "04",
      icon: "star",
      title: "Agile & Transparent Sprints",
      desc: "Weekly sprint demos, real-time repository visibility, direct director access, and milestone billing without unexpected cost overruns.",
    },
  ];

  return (
    <section className="w-full py-20 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Clearly Visible Photography + Editorial Intro */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
              The Macreel Advantage
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Engineered for Reliability, Performance &amp; Scale
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We unite deep software engineering craft with disciplined agile governance to deliver mission-critical digital systems that withstand real-world enterprise load.
            </p>

            <div className="overflow-hidden rounded-xl bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80"
                alt="Macreel Architecture Planning"
                className="w-full h-64 object-cover"
              />
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-300">
              <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
                <Icon name="check" size={14} />
              </span>
              <span>
                <strong className="text-white">100% On-Time Milestone Velocity</strong> — ISO 9001:2015 audited delivery standards
              </span>
            </div>
          </div>

          {/* Right Column: Clean Numbered 01-04 Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
            {points.map((pt) => (
              <div key={pt.num} className="border-t border-white/15 pt-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-sm font-bold text-blue-400">
                    {pt.num}
                  </span>
                  <Icon name={pt.icon} size={18} className="text-blue-300" />
                </div>
                <h3 className="text-base font-bold text-white">{pt.title}</h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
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
