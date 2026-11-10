import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/common/CTASection";
import { technologiesData } from "@/data/technologies";

export async function generateStaticParams() {
  return technologiesData.map((tech) => ({
    slug: tech.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tech = technologiesData.find((t) => t.slug === slug);
  if (!tech) {
    return { title: "Technology Not Found | Macreel Infosoft" };
  }
  return {
    title: `${tech.name} Development Services | Macreel Infosoft`,
    description: tech.description,
  };
}

export default async function TechnologyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tech = technologiesData.find((t) => t.slug === slug);

  if (!tech) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: "Technologies", href: "/technologies" },
            { label: tech.name },
          ]}
        />

        {/* Hero Banner for Technology */}
        <section className="mt-6 bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xs">
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 shadow-xs">
                <Icon name={tech.iconName} size={24} />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-100 text-indigo-800">
                {tech.categoryLabel}
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                {tech.proficiencyLevel} Proficiency
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              {tech.name} Development
            </h1>

            <p className="mt-3 text-lg font-semibold text-blue-600">
              {tech.tagline}
            </p>

            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              {tech.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={`/enquiry?tech=${encodeURIComponent(tech.name)}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20"
              >
                Hire {tech.name} Developers / Enquire
                <Icon name="arrow-right" size={16} />
              </Link>
              <Link
                href="/technologies"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all"
              >
                All Technologies
              </Link>
            </div>
          </div>
        </section>

        {/* Technical Features & Popular Use Cases */}
        <section className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Key Features */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-xs">
            <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-wider mb-2">
              <Icon name="cpu" size={16} />
              Core Capabilities
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-6">
              Why We Build With {tech.name}
            </h2>
            <ul className="space-y-4">
              {tech.keyFeatures.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon name="check" size={12} />
                  </div>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Use Cases */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-xs">
            <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider mb-2">
              <Icon name="layers" size={16} />
              Application Scenarios
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-6">
              Ideal Use Cases
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {tech.popularUseCases.map((useCase, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 font-semibold text-xs text-slate-800 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
                  <span>{useCase}</span>
                </div>
              ))}
            </div>

            {/* Benefits */}
            <div className="mt-8 pt-6 border-t border-slate-100">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">
                Key Advantages
              </h3>
              <ul className="space-y-2">
                {tech.benefits.map((b, idx) => (
                  <li key={idx} className="text-xs text-slate-600 flex items-center gap-2">
                    <Icon name="star" size={14} className="text-amber-500 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Related Services */}
        {tech.relatedServices && tech.relatedServices.length > 0 && (
          <section className="mt-12 bg-white p-8 rounded-3xl border border-slate-200/90 shadow-xs">
            <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider mb-2">
              <Icon name="software" size={16} />
              Services Synergy
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-4">
              Related Services Powered by {tech.name}
            </h2>
            <p className="text-sm text-slate-600 mb-6 max-w-2xl">
              Explore how Macreel incorporates {tech.name} into our core service offerings to build robust client systems.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tech.relatedServices.map((rel, idx) => (
                <Link
                  key={idx}
                  href={`/services/${rel.slug}`}
                  className="p-4 rounded-2xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 transition-all flex items-center justify-between group"
                >
                  <span className="font-bold text-xs text-slate-900 group-hover:text-blue-600 transition-colors">
                    {rel.title}
                  </span>
                  <Icon
                    name="arrow-right"
                    size={16}
                    className="text-slate-400 group-hover:text-blue-600 transition-colors"
                  />
                </Link>
              ))}
            </div>
          </section>
        )}

        <CTASection
          title={`Build Your Solution Using ${tech.name}`}
          subtitle="Speak with our certified specialists to assess feasibility, estimate timelines, and kick off development."
        />
      </div>
    </main>
  );
}

