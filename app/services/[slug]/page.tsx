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
    <main className="min-h-screen bg-slate-50 pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <Breadcrumb
          items={[
            { label: "Services", href: "/services" },
            { label: service.title },
          ]}
        />

        {/* Hero Banner for Service */}
        <section className="mt-6 bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xs overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 shadow-xs">
                  <Icon name={service.iconName} size={24} />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-100 text-blue-800">
                  {service.category}
                </span>
                {service.badge && (
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                    {service.badge}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                {service.title}
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
                {service.fullDescription}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/enquiry"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20"
                >
                  Request a Consultation
                  <Icon name="arrow-right" size={16} />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all"
                >
                  Back to All Services
                </Link>
              </div>
            </div>

            {/* Visual Hero Image for Service */}
            {service.image && (
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 group">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-72 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Capabilities and Benefits */}
        <section data-aos="fade-up" className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Capabilities */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-xs">
            <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider mb-2">
              <Icon name="check" size={16} />
              Capabilities
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-6">
              What We Deliver
            </h2>
            <ul className="space-y-4">
              {service.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon name="check" size={12} />
                  </div>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Benefits */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-xs">
            <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-wider mb-2">
              <Icon name="star" size={16} />
              Value Proposition
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-6">
              Key Business Benefits
            </h2>
            <ul className="space-y-4">
              {service.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                  <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon name="star" size={12} />
                  </div>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Associated Technologies */}
        <section data-aos="fade-up" className="mt-12 bg-white p-8 rounded-3xl border border-slate-200/90 shadow-xs">
          <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider mb-2">
            <Icon name="code" size={16} />
            Tech Stack
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-4">
            Technologies Used in this Service
          </h2>
          <p className="text-sm text-slate-600 mb-6 max-w-2xl">
            We use these modern programming languages, frameworks, and tools to implement {service.title.toLowerCase()}.
          </p>
          <div className="flex flex-wrap gap-2.5">
            {service.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 text-slate-800 border border-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Execution Process Steps */}
        <section data-aos="fade-up" className="mt-12 bg-white p-8 rounded-3xl border border-slate-200/90 shadow-xs">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Methodology
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Our Agile Delivery Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((step, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 relative"
              >
                <div className="text-2xl font-black text-blue-600 font-mono mb-2">
                  {step.step}
                </div>
                <h3 className="font-bold text-base text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        {service.faqs && service.faqs.length > 0 && (
          <section data-aos="fade-up" className="mt-12 bg-white p-8 rounded-3xl border border-slate-200/90 shadow-xs">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {service.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80"
                >
                  <h3 className="font-bold text-sm text-slate-900 mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <CTASection
        title={`Start Your ${service.title} Project`}
        subtitle="Get in touch with Macreel's senior engineering team to discuss scope, timeline, and an accurate estimate."
      />
    </main>
  );
}
