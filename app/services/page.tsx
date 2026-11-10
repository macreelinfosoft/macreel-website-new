import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/common/CTASection";
import { servicesData } from "@/data/services";

export const metadata: Metadata = {
  title: "IT Services & Solutions | Macreel Infosoft",
  description:
    "Explore Macreel Infosoft's IT services including custom software development, web applications, mobile apps, e-commerce, cloud DevOps, and digital marketing.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: "Services" }]} />

        <div className="pt-6 pb-12">
          <SectionHeading
            badge="Services Portfolio"
            title="Comprehensive IT & Software Services"
            subtitle="Tailored digital solutions engineered to streamline enterprise processes, accelerate user adoption, and drive measurable business ROI."
          />
        </div>

        {/* Services List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl p-7 border border-slate-200/90 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200">
                    <Icon name={service.iconName} size={24} />
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                    {service.category}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  <Link href={`/services/${service.slug}`}>
                    {service.title}
                  </Link>
                </h2>

                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {service.shortDescription}
                </p>

                {/* Features checklist */}
                <div className="mt-5 pt-4 border-t border-slate-100 space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                    Key Capabilities
                  </span>
                  {service.features.slice(0, 4).map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                      <Icon name="check" size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Pills */}
                <div className="mt-5 flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
                  {service.technologies.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <Link
                  href={`/services/${service.slug}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-xs"
                >
                  View Details & Process
                  <Icon name="arrow-right" size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <CTASection
          title="Looking for a Custom Software Solution?"
          subtitle="Speak with our solutions architects to design an architecture that matches your business objectives."
        />
      </div>
    </main>
  );
}

