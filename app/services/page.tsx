import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/common/CTASection";
import { servicesData } from "@/data/services";

export const metadata: Metadata = {
  title: "Software Development Services | Macreel Infosoft",
  description:
    "Explore Macreel Infosoft's custom software development services including bespoke enterprise software, web applications, mobile apps, and e-commerce solutions.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Full-Width Dark Banner Header */}
      <section className="w-full bg-primary-light/70 text-foreground py-12 sm:py-14 border-b border-primary-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Services Portfolio
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
            Software Development Services
          </h1>
          <div className="w-12 h-0.5 bg-primary mx-auto mt-4" />
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed">
            Tailored software systems engineered to streamline enterprise processes, automate operations, and drive measurable business ROI.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
        <Breadcrumb items={[{ label: "Services" }]} />

        {/* Clean Hairline Grid (No Heavy Cards) */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200 bg-white">
          {servicesData.map((service, idx) => (
            <div
              key={service.id}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 100}
              className="p-8 border-r border-b border-slate-200 flex flex-col justify-between group hover:bg-slate-50/70 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-lg bg-primary-light text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <Icon name={service.iconName} size={22} />
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {service.category}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">
                  <Link href={`/services/${service.slug}`}>{service.title}</Link>
                </h2>

                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {service.shortDescription}
                </p>

                <ul className="mt-5 space-y-2 text-xs text-slate-600">
                  {service.features.slice(0, 3).map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2">
                      <Icon name="check" size={14} className="text-primary shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
                  <span className="font-semibold text-slate-700">Stack: </span>
                  {service.technologies.slice(0, 4).join(" · ")}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary-hover"
                >
                  View Details & Process
                  <Icon name="arrow-right" size={14} />
                </Link>
                <Link
                  href="/enquiry"
                  className="text-xs font-semibold text-slate-500 hover:text-slate-900"
                >
                  Request Quote
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <CTASection
        title="Looking for a Custom Software Solution?"
        subtitle="Speak with our solutions architects to design an architecture that matches your business objectives."
      />
    </main>
  );
}
