import React from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/common/CTASection";
import { companyInfo } from "@/data/company";

export const metadata: Metadata = {
  title: "Privacy Policy | Macreel Infosoft Pvt. Ltd.",
  description:
    "Learn how Macreel Infosoft Pvt. Ltd. collects, uses, and protects your personal and business information.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="w-full bg-soft-grid text-foreground py-12 sm:py-14 border-b border-primary-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Legal &amp; Compliance
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
            Privacy Policy
          </h1>
          <div className="w-12 h-0.5 bg-primary mx-auto mt-4" />
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed">
            How {companyInfo.fullName} collects, uses, and safeguards your information across our website and custom software services.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
        <Breadcrumb items={[{ label: "Privacy Policy" }]} />

        <div className="mt-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-8 text-sm sm:text-base text-slate-600 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">1. Information We Collect</h2>
            <p>
              When you submit a contact form, project enquiry, or interview scheduling request on our website, we may collect your name, email address, phone number, organization details, and project requirements.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">2. How We Use Your Information</h2>
            <p>
              We use the information you provide to respond to your enquiries, prepare custom software proposals, coordinate technical consultations, and improve our digital services. We do not sell or rent your personal information to third parties.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">3. Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your submitted data against unauthorized access, alteration, or disclosure.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">4. Contact Us</h2>
            <p>
              For any questions regarding this Privacy Policy or your personal data, please contact us at{" "}
              <a
                href={`mailto:${companyInfo.contact.email}`}
                className="text-primary font-semibold hover:underline"
              >
                {companyInfo.contact.email}
              </a>{" "}
              or call {companyInfo.contact.phone}.
            </p>
          </section>
        </div>
      </div>

      <CTASection />
    </main>
  );
}
