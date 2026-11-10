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

        {/* Hero Section with Visual Image */}
        <section className="mt-6 bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xs overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200 mb-4">
                About Macreel Infosoft
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Empowering Global Enterprises Through Thoughtful Engineering.
              </h1>
              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed">
                Macreel Infosoft Pvt. Ltd. was founded with a singular conviction: to deliver enterprise-grade digital systems and custom software that solve genuine business bottlenecks. Over 12+ years, we have grown into a multidisciplinary software agency trusted by 300+ clients across India and internationally.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href="/enquiry"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-all"
                >
                  Start Project Discussion
                  <Icon name="arrow-right" size={16} />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all"
                >
                  Our IT Services
                </Link>
              </div>
            </div>

            {/* Visual Workspace Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 group">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
                  alt="Macreel Team at Work"
                  className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-white/60 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
                      <Icon name="shield" size={20} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">12+ Years in IT Excellence</div>
                      <div className="text-xs text-slate-500">ISO Certified Engineering Standards</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {companyInfo.stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white p-7 rounded-2xl border border-slate-200/90 text-center shadow-xs hover:shadow-md transition-shadow"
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

        {/* Mission & Vision with Visual Feature */}
        <section className="mt-14 bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xs overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                <img
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80"
                  alt="Macreel Leadership and Innovation"
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200">
                Our Purpose
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Architecting Technology That Transforms Everyday Operations.
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                <p>
                  At Macreel Infosoft, our mission is to eliminate operational friction through bespoke software engineering. We believe that true digital transformation isn’t about chasing every passing trend—it is about writing rock-solid code, creating clear user experiences, and ensuring scalable system uptime.
                </p>
                <p>
                  From educational campuses managing thousands of students to enterprises coordinating distributed operations, our solutions are engineered for real-world resilience.
                </p>
              </div>
            </div>
          </div>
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
                className="bg-white p-8 rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition-shadow"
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
