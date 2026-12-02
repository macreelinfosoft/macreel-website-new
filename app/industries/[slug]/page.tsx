import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/common/CTASection";
import { industryDomains } from "@/data/home";

export async function generateStaticParams() {
  return industryDomains.map((domain) => ({
    slug: domain.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const domain = industryDomains.find((d) => d.slug === slug);
  if (!domain) {
    return { title: "Industry Not Found | Macreel Infosoft" };
  }
  return {
    title: `${domain.name} Software Solutions | Macreel Infosoft`,
    description: domain.description,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const domain = industryDomains.find((d) => d.slug === slug);

  if (!domain) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Full-Width Dark Banner Header */}
      <section className="w-full bg-primary-light/70 text-foreground py-12 sm:py-14 border-b border-primary-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Industry Solutions
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
            {domain.name}
          </h1>
          <div className="w-12 h-0.5 bg-primary mx-auto mt-4" />
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed">
            {domain.tagline}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
        <Breadcrumb
          items={[
            { label: "Industries", href: "/#industries" },
            { label: domain.name },
          ]}
        />

        {/* Structured 2-Column Layout: Sticky Left Sidebar + Open Editorial Content */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Sidebar */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-6">
            <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/70">
              <div className="px-4 py-3 bg-primary text-white text-xs font-bold uppercase tracking-wider">
                Industries We Serve
              </div>
              <nav className="divide-y divide-slate-200">
                {industryDomains.map((item) => {
                  const isActive = item.slug === domain.slug;
                  return (
                    <Link
                      key={item.slug}
                      href={`/industries/${item.slug}`}
                      className={`flex items-center justify-between px-4 py-3 text-xs font-semibold transition-colors ${
                        isActive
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
              href={`/enquiry?service=${encodeURIComponent(domain.name)}`}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-bold text-xs sm:text-sm text-white bg-primary hover:bg-primary-hover transition-colors"
            >
              Consult for {domain.name}
              <Icon name="arrow-right" size={14} />
            </Link>
          </aside>

          {/* Right Editorial Content */}
          <div className="lg:col-span-9 space-y-12">
            {/* Overview & Visual */}
            <section className="space-y-6">
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
                {domain.fullDescription}
              </p>

              <div className="overflow-hidden rounded-xl bg-slate-100 max-h-80">
                <img
                  src={domain.image}
                  alt={domain.name}
                  className="w-full h-72 sm:h-80 object-cover"
                />
              </div>
            </section>

            {/* Core Capabilities & Key Business Benefits */}
            <section data-aos="fade-up" className="pt-8 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 mb-4">
                  Core Software Capabilities
                </h2>
                <ul className="space-y-3">
                  {domain.capabilities.map((cap, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Icon name="check" size={16} className="text-primary shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-slate-900 mb-4">
                  Business Outcomes
                </h2>
                <ul className="space-y-3">
                  {domain.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Icon name="star" size={16} className="text-amber-500 shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Key Systems Engineered */}
            <section data-aos="fade-up" className="pt-8 border-t border-slate-200">
              <h2 className="text-xl font-extrabold text-slate-900 mb-4">
                Key Systems Engineered
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {domain.solutions.map((sol) => (
                  <div
                    key={sol}
                    className="border-l-2 border-primary pl-4 py-2 bg-slate-50/70"
                  >
                    <div className="text-sm font-bold text-slate-900">{sol}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Recommended Tech Stack */}
            <section data-aos="fade-up" className="pt-8 border-t border-slate-200">
              <h2 className="text-xl font-extrabold text-slate-900 mb-2">
                Technologies Used
              </h2>
              <p className="text-sm text-slate-600 mb-4">
                Proven engineering stack powering our {domain.name.toLowerCase()} solutions.
              </p>
              <div className="flex flex-wrap gap-2">
                {domain.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-md text-xs font-semibold bg-slate-100 text-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      <CTASection
        title={`Build Custom Software for ${domain.name}`}
        subtitle="Speak with our senior engineering team to review your domain workflows, integration needs, and delivery roadmap."
        buttonText="Request Project Proposal"
        buttonLink={`/enquiry?service=${encodeURIComponent(domain.name)}`}
      />
    </main>
  );
}
