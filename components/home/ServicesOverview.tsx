"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { servicesData } from "@/data/services";

export function ServicesOverview() {
  const [activeSlug, setActiveSlug] = useState(servicesData[0].slug);
  const activeService =
    servicesData.find((s) => s.slug === activeSlug) ?? servicesData[0];

  return (
    <section className="py-20 bg-dark-bg text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary-soft">
              What We Provide
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
              Custom Software Development Services
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300 leading-relaxed">
              Select a service area below to inspect our engineering deliverables, technology stack, and business outcomes.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-bold text-primary-soft hover:text-primary-muted shrink-0"
          >
            View All Services
            <Icon name="arrow-right" size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Vertical Selector */}
          <div className="lg:col-span-4 divide-y divide-white/10 border-y border-white/10">
            {servicesData.map((service) => {
              const isActive = service.slug === activeService.slug;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveSlug(service.slug)}
                  className={`w-full text-left px-4 py-4 flex items-center justify-between gap-3 transition-colors cursor-pointer ${isActive
                    ? "bg-primary text-white"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon name={service.iconName} size={18} className="shrink-0" />
                    <span className="text-sm font-bold">{service.title}</span>
                  </div>
                  <Icon name="arrow-right" size={14} className="shrink-0 opacity-75" />
                </button>
              );
            })}
          </div>

          {/* Right Active Service Panel */}
          <div className="lg:col-span-8 bg-white/5 border border-white/10 rounded-xl p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-primary-soft">
                  {activeService.category}
                </span>
                <h3 className="text-2xl font-extrabold text-white mt-1">
                  {activeService.title}
                </h3>
              </div>
              <Link
                href={`/services/${activeService.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold text-white bg-primary hover:bg-primary transition-colors shrink-0 self-start sm:self-auto"
              >
                Explore Full Details
                <Icon name="arrow-right" size={14} />
              </Link>
            </div>

            {activeService.image && (
              <div className="overflow-hidden rounded-lg h-52 bg-slate-800">
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {activeService.fullDescription}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-primary-muted mb-3">
                  Key Capabilities
                </h4>
                <ul className="space-y-2.5 text-sm text-slate-200">
                  {activeService.features.slice(0, 4).map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Icon name="check" size={15} className="text-primary-soft shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-primary-muted mb-3">
                  Business Benefits
                </h4>
                <ul className="space-y-2.5 text-sm text-slate-200">
                  {activeService.benefits.slice(0, 4).map((ben, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Icon name="star" size={15} className="text-amber-400 shrink-0 mt-0.5" />
                      <span>{ben}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {activeService.technologies.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-semibold px-3 py-1 rounded bg-white/10 text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <Link
                href="/enquiry"
                className="text-xs font-bold text-primary-soft hover:text-primary-muted"
              >
                Request Estimate →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServicesOverview;
