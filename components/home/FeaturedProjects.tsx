import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/common/SectionHeading";
import { featuredProjects } from "@/data/home";

export function FeaturedProjects() {
  return (
    <section className="py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Proof of Delivery"
          title="Featured Software Projects & Case Studies"
          subtitle="Explore selected enterprise software platforms and custom applications architected, developed, and maintained by Macreel Infosoft."
        />

        <div className="mt-14 space-y-12">
          {featuredProjects.map((project, idx) => (
            <div
              key={project.id}
              className={`bg-slate-50 rounded-3xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 ${idx % 2 === 1 ? "lg:grid-flow-dense" : ""
                }`}
            >
              {/* Text & Specs Column */}
              <div
                className={`lg:col-span-7 space-y-5 ${idx % 2 === 1 ? "lg:col-start-6" : ""
                  }`}
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-primary-light text-primary-hover">
                    {project.industry}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    Client: {project.clientCategory}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                  {project.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {project.description}
                </p>

                {/* Outcome Metrics Strip */}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  {project.metrics.map((m, mIdx) => (
                    <div
                      key={mIdx}
                      className="bg-white p-3.5 rounded-xl border border-slate-200/80 text-center"
                    >
                      <div className="text-xl sm:text-2xl font-black text-primary font-mono">
                        {m.value}
                      </div>
                      <div className="text-[11px] font-medium text-slate-500 mt-0.5 leading-tight">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="pt-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                    Core Technologies
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white text-slate-700 border border-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA Action */}
                <div className="pt-3">
                  <Link
                    href={`/enquiry?service=${encodeURIComponent(project.title)}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-primary hover:bg-primary-hover transition-all shadow-xs"
                  >
                    Discuss a Similar Project
                    <Icon name="arrow-right" size={14} />
                  </Link>
                </div>
              </div>

              {/* Visual Preview Image */}
              <div
                className={`lg:col-span-5 relative ${idx % 2 === 1 ? "lg:col-start-1" : ""
                  }`}
              >
                <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 group">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-72 sm:h-84 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-base/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-white/60 shadow-md">
                    <span className="text-xs font-bold text-slate-900 block truncate">
                      {project.title}
                    </span>
                    <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1.5 mt-0.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Live in Production
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedProjects;

