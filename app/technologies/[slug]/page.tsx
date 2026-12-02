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
    title: `${tech.name} Services | Macreel Infosoft`,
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
    <main className="min-h-screen bg-white">
      {/* Full-Width Dark Banner Header */}
      <section className="w-full bg-primary-light/70 text-foreground py-12 sm:py-14 border-b border-primary-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            {tech.categoryLabel}
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
            {tech.name}
          </h1>
          <div className="w-12 h-0.5 bg-primary mx-auto mt-4" />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
        <Breadcrumb
          items={[
            { label: "Technologies", href: "/technologies" },
            { label: tech.name },
          ]}
        />

        {/* Structured 2-Column Layout: Sticky Left Sidebar + Open Editorial Content */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Sidebar */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-6">
            <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/70">
              <div className="px-4 py-3 bg-primary text-white text-xs font-bold uppercase tracking-wider">
                Technologies
              </div>
              <nav className="divide-y divide-slate-200">
                {technologiesData.map((item) => {
                  const isActive = item.slug === tech.slug;
                  return (
                    <Link
                      key={item.id}
                      href={`/technologies/${item.slug}`}
                      className={`flex items-center justify-between px-4 py-2.5 text-xs font-semibold transition-colors ${isActive
                        ? "bg-primary-light text-primary-hover border-l-2 border-primary"
                        : "text-slate-700 hover:bg-white hover:text-primary"
                        }`}
                    >
                      <span>{item.name}</span>
                      <Icon name="arrow-right" size={12} className="shrink-0 opacity-60" />
                    </Link>
                  );
                })}
              </nav>
            </div>

            <Link
              href={`/enquiry?service=${encodeURIComponent(tech.name)}`}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-bold text-xs sm:text-sm text-white bg-primary hover:bg-primary-hover transition-colors"
            >
              Enquire About {tech.name}
              <Icon name="arrow-right" size={14} />
            </Link>
          </aside>

          {/* Right Editorial Content */}
          <div className="lg:col-span-9 space-y-12">
            <section>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
                {tech.description}
              </p>
            </section>

            {/* Core Capabilities & Common Use Cases */}
            <section data-aos="fade-up" className="pt-8 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 mb-4">
                  Core Capabilities
                </h2>
                <ul className="space-y-3">
                  {tech.keyFeatures.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Icon name="check" size={16} className="text-primary shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-slate-900 mb-4">
                  Enterprise Use Cases
                </h2>
                <ul className="space-y-3">
                  {tech.popularUseCases.map((uc, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Icon name="star" size={16} className="text-amber-500 shrink-0 mt-0.5" />
                      <span>{uc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Related Services */}
            {tech.relatedServices && tech.relatedServices.length > 0 && (
              <section data-aos="fade-up" className="pt-8 border-t border-slate-200">
                <h2 className="text-xl font-extrabold text-slate-900 mb-4">
                  Related Services Using {tech.name}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {tech.relatedServices.map((rel, idx) => (
                    <Link
                      key={idx}
                      href={`/services/${rel.slug}`}
                      className="p-4 border-l-2 border-slate-200 hover:border-primary bg-slate-50/70 hover:bg-primary-light/50 transition-all flex items-center justify-between group"
                    >
                      <span className="font-bold text-sm text-slate-900 group-hover:text-primary transition-colors">
                        {rel.title}
                      </span>
                      <Icon
                        name="arrow-right"
                        size={15}
                        className="text-slate-400 group-hover:text-primary transition-colors"
                      />
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>

      <CTASection
        title={`Looking to Build with ${tech.name}?`}
        subtitle="Connect with our solutions team to discuss your project requirements and technical specifications."
        buttonText="Start Project Enquiry"
        buttonLink={`/enquiry?service=${encodeURIComponent(tech.name)}`}
      />
    </main>
  );
}
