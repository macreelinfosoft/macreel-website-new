import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/common/CTASection";
import { servicesData } from "@/data/services";

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) {
    return { title: "Service Not Found | Macreel Infosoft" };
  }
  return {
    title: `${service.title} | Macreel Infosoft`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Editorial Split Hero */}
      <section className="border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pb-16 lg:pb-20">
          <div className="mb-8">
            <Breadcrumb
              items={[
                { label: "Services", href: "/services" },
                { label: service.title },
              ]}
            />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                {service.fullDescription}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/enquiry"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm text-white bg-primary hover:bg-primary-hover transition-colors"
                >
                  Request a Quote
                  <Icon name="arrow-right" size={15} />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-slate-700 hover:text-primary transition-colors"
                >
                  Talk to Our Team
                  <Icon name="arrow-right" size={14} />
                </Link>
              </div>
            </div>

            {service.image && (
              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden max-h-[420px] flex items-center justify-center">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full  object-contain rounded-lg"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Capabilities & Business Outcomes (Open Editorial Split) */}
      <section className="border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  Scope of Work
                </p>
                <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900 tracking-tight">
                  What We Deliver
                </h2>
              </div>
              <ul className="divide-y divide-slate-200/80 border-t border-slate-200">
                {service.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="py-3.5 flex items-start gap-3 text-sm sm:text-base text-slate-700"
                  >
                    <Icon
                      name="check"
                      size={17}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  Business Impact
                </p>
                <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900 tracking-tight">
                  Key Benefits
                </h2>
              </div>
              <ul className="divide-y divide-slate-200/80 border-t border-slate-200">
                {service.benefits.map((benefit, idx) => (
                  <li
                    key={idx}
                    className="py-3.5 flex items-start gap-3 text-sm sm:text-base text-slate-700"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Process (Clean 4-Column Horizontal Steps) */}
      <section className="bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              How We Work
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Our Development Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.process.map((step, idx) => (
              <div
                key={idx}
                className="border-t-2 border-slate-900 pt-5 space-y-2"
              >
                <span className="block font-mono text-2xl font-black text-slate-300">
                  {step.step}
                </span>
                <h3 className="text-base font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Strip */}
      <section className="border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Technologies &amp; Stack
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Core tools and frameworks used for {service.title.toLowerCase()}.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {service.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 rounded-full border border-slate-200 bg-white text-xs font-semibold text-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs (Editorial 2-Column) */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-4">
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  FAQs
                </p>
                <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900 tracking-tight">
                  Frequently Asked Questions
                </h2>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                  Quick answers about our {service.title.toLowerCase()} workflow, timelines, and deliverables.
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-slate-200">
                {service.faqs.map((faq, idx) => (
                  <div key={idx} className="py-5">
                    <h3 className="font-bold text-base text-slate-900 mb-1.5">
                      {faq.question}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Mobile Service Switcher */}
      <section className="lg:hidden border-b border-slate-200 bg-slate-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">
            Explore Other Services
          </p>
          <div className="flex flex-wrap gap-2">
            {servicesData.map((item) => {
              const isActive = item.slug === service.slug;
              return (
                <Link
                  key={item.id}
                  href={`/services/${item.slug}`}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${isActive
                    ? "bg-slate-900 text-white"
                    : "bg-white border border-slate-200 text-slate-700"
                    }`}
                >
                  {item.title}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        title={`Start Your ${service.title} Project`}
        subtitle="Get in touch with Macreel's engineering team to discuss scope, timeline, and an accurate estimate."
      />
    </main>
  );
}
