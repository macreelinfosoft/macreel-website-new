import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/common/SectionHeading";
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
    <main className="min-h-screen bg-slate-50 pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <Breadcrumb items={[{ label: "Services" }]} />

        <div className="pt-6 pb-12">
          <SectionHeading
            badge="Services Portfolio"
            title="Custom Software Development Services"
            subtitle="Tailored software systems engineered to streamline enterprise processes, automate operations, and drive measurable business ROI."
          />
        </div>

        {/* Services List with Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, idx) => (
            <div
              key={service.id}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 100}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
            >
              <div>
                {/* Visual Image Header */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                  {service.image && (
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                  {/* Icon & Badge on Image */}
                  <div className="absolute top-4 left-4">
                    <div className="w-10 h-10 rounded-xl bg-white/95 backdrop-blur-md text-blue-600 flex items-center justify-center shadow-md">
                      <Icon name={service.iconName} size={20} />
                    </div>
                  </div>

                  <div className="absolute top-4 right-4">
                    <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-blue-300 border border-slate-700">
                      {service.category}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-4 right-4">
                    <h2 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                      <Link href={`/services/${service.slug}`}>
                        {service.title}
                      </Link>
                    </h2>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {service.shortDescription}
                  </p>

                  {/* Features checklist */}
                  <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                      Key Capabilities
                    </span>
                    {service.features.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                        <Icon name="check" size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
                    {service.technologies.slice(0, 4).map((t, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <div className="pt-3 border-t border-slate-100">
                  <Link
                    href={`/services/${service.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-xs"
                  >
                    View Details & Process
                    <Icon name="arrow-right" size={14} />
                  </Link>
                </div>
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
