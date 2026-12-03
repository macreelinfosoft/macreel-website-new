import React from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/common/CTASection";
import { companyInfo } from "@/data/company";

export const metadata: Metadata = {
  title: "Terms & Conditions | Macreel Infosoft Pvt. Ltd.",
  description:
    "Read the Terms and Conditions governing the use of the Macreel Infosoft Pvt. Ltd. website and software development services.",
};

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="w-full bg-soft-grid text-foreground py-12 sm:py-14 border-b border-primary-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Legal &amp; Compliance
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
            Terms &amp; Conditions
          </h1>
          <div className="w-12 h-0.5 bg-primary mx-auto mt-4" />
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed">
            Terms governing access to and use of {companyInfo.fullName}&apos;s website, digital platforms, and custom software services.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
        <Breadcrumb items={[{ label: "Terms & Conditions" }]} />

        <div className="mt-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-8 text-sm sm:text-base text-slate-600 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">1. Acceptance of Terms</h2>
            <p>
              By accessing or using this website, you agree to be bound by these Terms &amp; Conditions and all applicable laws and regulations.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">2. Intellectual Property</h2>
            <p>
              All content, trademarks, logos, graphics, and software materials published on this website are the property of {companyInfo.fullName} unless otherwise stated and may not be reproduced without prior written consent.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">3. Service Engagements</h2>
            <p>
              Project scopes, timelines, deliverables, and payment terms for custom software development, web design, mobile applications, and digital marketing services are governed by mutually executed statements of work or service agreements.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">4. Contact Information</h2>
            <p>
              If you have questions about these Terms &amp; Conditions, please reach out to{" "}
              <a
                href={`mailto:${companyInfo.contact.email}`}
                className="text-primary font-semibold hover:underline"
              >
                {companyInfo.contact.email}
              </a>{" "}
              at {companyInfo.contact.address.street}, {companyInfo.contact.address.city}, {companyInfo.contact.address.state} {companyInfo.contact.address.postalCode}.
            </p>
          </section>
        </div>
      </div>

      <CTASection />
    </main>
  );
}
