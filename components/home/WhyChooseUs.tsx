import React from "react";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/common/SectionHeading";
import { companyInfo } from "@/data/company";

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
    <section className="py-20 bg-slate-50 border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Why Macreel"
          title="Engineered for Reliability & Scale"
          subtitle="We combine deep technical capabilities with disciplined agile execution to deliver mission-critical software solutions."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {points.map((pt, idx) => (
            <div
              key={idx}
              className="bg-white p-7 rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5">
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
    </section>
  );
}

