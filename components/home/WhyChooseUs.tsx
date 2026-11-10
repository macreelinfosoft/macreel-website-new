import React from "react";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/common/SectionHeading";

export function WhyChooseUs() {
  const points = [
    {
      icon: "shield",
      title: "Enterprise Quality & Security",
      desc: "Strict adherence to OWASP security guidelines, code reviews, and automated CI/CD pipeline tests.",
    },
    {
      icon: "cpu",
      title: "Modern Tech Architectures",
      desc: "Future-proof tech stacks with microservices, serverless elasticity, and clean design patterns.",
    },
    {
      icon: "users",
      title: "Dedicated Senior Engineers",
      desc: "Experienced full-stack developers, mobile specialists, and DevOps architects dedicated to your project.",
    },
    {
      icon: "star",
      title: "Agile & Transparent Sprints",
      desc: "Weekly sprint demos, real-time code visibility, and predictable delivery milestones without hidden fees.",
    },
  ];

  return (
    <section className="py-20 bg-white border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Why Macreel"
          title="Engineered for Reliability & Scale"
          subtitle="We combine deep technical capabilities with disciplined agile execution to deliver mission-critical software solutions."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Visual Image Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-xl group">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
                alt="Macreel Engineering Team"
                className="w-full h-[460px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

              {/* Floating Highlight Card */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-white/95 backdrop-blur-md border border-white/60 shadow-lg text-slate-900">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                    <Icon name="check" size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold">100% On-Time Sprint Milestones</div>
                    <div className="text-xs text-slate-500">Agile velocity tracking with zero surprises</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Points Grid Column */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {points.map((pt, idx) => (
              <div
                key={idx}
                className="bg-slate-50 hover:bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Icon name={pt.icon} size={22} />
                </div>
                <h3 className="text-base font-bold text-slate-900">{pt.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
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
