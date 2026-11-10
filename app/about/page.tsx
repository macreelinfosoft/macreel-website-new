import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CTASection } from "@/components/common/CTASection";
import { companyInfo } from "@/data/company";

export const metadata: Metadata = {
  title: "About Us | Macreel Infosoft Pvt. Ltd.",
  description:
    "Learn about Macreel Infosoft, our 12+ years of software engineering excellence, core values, leadership, and mission.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: "About Us" }]} />

        {/* Hero Section */}
        <section className="mt-6 bg-white rounded-3xl p-8 sm:p-14 border border-slate-200/90 shadow-xs">
          <div className="max-w-3xl">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200 mb-4">
              About Macreel Infosoft
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              Empowering Global Enterprises Through Thoughtful Engineering.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed">
              Macreel Infosoft Pvt. Ltd. was founded with a singular conviction: to deliver enterprise-grade digital systems and custom software that solve genuine business bottlenecks. Over 12+ years, we have grown into a multidisciplinary software agency trusted by 300+ clients across India and internationally.
            </p>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {companyInfo.stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white p-7 rounded-2xl border border-slate-200/90 text-center shadow-xs"
            >
              <div className="text-3xl sm:text-4xl font-black text-blue-600">
                {stat.value}
              </div>
              <div className="mt-2 text-xs sm:text-sm font-semibold text-slate-600">
                {stat.label}
              </div>
            </div>
          ))}
        </section>

        {/* Core Values */}
        <section className="mt-14">
          <SectionHeading
            badge="Our Principles"
            title="Core Values Driving Every Sprint"
            subtitle="Our culture is founded on engineering rigor, transparent client communication, and measurable business impact."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {companyInfo.coreValues.map((value, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-2xl border border-slate-200/90 shadow-xs"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm mb-4">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <CTASection
          title="Looking to Collaborate With Us?"
          subtitle="Explore career opportunities or discuss a software development partnership with our leadership team."
        />
      </div>
    </main>
  );
}

