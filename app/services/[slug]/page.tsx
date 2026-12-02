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
    <main className="min-h-screen bg-white">
      {/* Full-Width Dark Banner Header (Matches Reference) */}
      <section className="w-full bg-primary-light/70 text-foreground py-12 sm:py-14 border-b border-primary-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            {service.category}
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
            {service.title}
          </h1>
          <div className="w-12 h-0.5 bg-primary mx-auto mt-4" />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
        <Breadcrumb
          items={[
            { label: "Services", href: "/services" },
            { label: service.title },
          ]}
        />

        {/* Structured 2-Column Layout: Sticky Left Sidebar + Open Editorial Content */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Sidebar */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-6">
            <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/70">
              <div className="px-4 py-3 bg-primary text-white text-xs font-bold uppercase tracking-wider">
                Our Services
              </div>
              <nav className="divide-y divide-slate-200">
                {servicesData.map((item) => {
                  const isActive = item.slug === service.slug;
                  return (
                    <Link
                      key={item.id}
                      href={`/services/${item.slug}`}
                      className={`flex items-center justify-between px-4 py-3 text-xs font-semibold transition-colors ${
                        isActive
                          ? "bg-primary-light text-primary-hover border-l-2 border-primary"
                          : "text-slate-700 hover:bg-white hover:text-primary"
                      }`}
                    >
                      <span>{item.title}</span>
                      <Icon name="arrow-right" size={12} className="shrink-0 opacity-60" />
                    </Link>
                  );
                })}
              </nav>
            </div>

            <Link
              href="/enquiry"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-bold text-xs sm:text-sm text-white bg-primary hover:bg-primary-hover transition-colors"
            >
              Request Quote
              <Icon name="arrow-right" size={14} />
            </Link>
          </aside>

          {/* Right Editorial Content */}
          <div className="lg:col-span-9 space-y-12">
            {/* Overview & Visual */}
            <section className="space-y-6">
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
                {service.fullDescription}
              </p>

              {service.image && (
                <div className="overflow-hidden rounded-xl bg-slate-100 max-h-80">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-72 sm:h-80 object-cover"
                  />
                </div>
              )}
            </section>

            {/* Capabilities & Key Benefits (Clean 2-Column Editorial) */}
            <section data-aos="fade-up" className="pt-8 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 mb-4">
                  What We Deliver
                </h2>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Icon name="check" size={16} className="text-primary shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-slate-900 mb-4">
                  Key Business Benefits
                </h2>
                <ul className="space-y-3">
                  {service.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Icon name="star" size={16} className="text-amber-500 shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Technologies */}
            <section data-aos="fade-up" className="pt-8 border-t border-slate-200">
              <h2 className="text-xl font-extrabold text-slate-900 mb-2">
                Technologies & Tools Used
              </h2>
              <p className="text-sm text-slate-600 mb-4">
                Modern programming languages, frameworks, and databases used to implement {service.title.toLowerCase()}.
              </p>
              <div className="flex flex-wrap gap-2">
                {service.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-1.5 rounded-md text-xs font-semibold bg-slate-100 text-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {/* Software Development Process */}
            <section data-aos="fade-up" className="pt-8 border-t border-slate-200">
              <h2 className="text-xl font-extrabold text-slate-900 mb-6">
                Software Development Process
              </h2>
              <div className="space-y-6">
                {service.process.map((step, idx) => (
                  <div
                    key={idx}
                    className="border-l-2 border-primary pl-5 py-1"
                  >
                    <div className="text-xs font-mono font-bold text-primary uppercase tracking-wider">
                      {step.step}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mt-0.5">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mt-1">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQs */}
            {service.faqs && service.faqs.length > 0 && (
              <section data-aos="fade-up" className="pt-8 border-t border-slate-200">
                <h2 className="text-xl font-extrabold text-slate-900 mb-4">
                  Frequently Asked Questions
                </h2>
                <div className="divide-y divide-slate-200 border-y border-slate-200">
                  {service.faqs.map((faq, idx) => (
                    <div key={idx} className="py-4">
                      <h3 className="font-bold text-sm text-slate-900 mb-1.5">
                        {faq.question}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>

      <CTASection
        title={`Start Your ${service.title} Project`}
        subtitle="Get in touch with Macreel's senior engineering team to discuss scope, timeline, and an accurate estimate."
      />
    </main>
  );
}
