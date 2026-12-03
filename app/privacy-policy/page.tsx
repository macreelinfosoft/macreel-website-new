import React from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/common/CTASection";
import { companyInfo } from "@/data/company";

export const metadata: Metadata = {
  title: "Privacy Policy | Macreel Infosoft Pvt. Ltd.",
  description:
    "Privacy Policy for Macreel Infosoft Pvt. Ltd. (www.macreel.co.in) covering Personal Information collection, Log Data, Cookies, and contact details.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="w-full bg-soft-grid text-foreground py-12 sm:py-14 border-b border-primary-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Last updated: 28.08.2024
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
            Privacy Policy
          </h1>
          <div className="w-12 h-0.5 bg-primary mx-auto mt-4" />
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed">
            {companyInfo.fullName} operates{" "}
            <a
              href="https://www.macreel.co.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:underline"
            >
              www.macreel.co.in
            </a>
            . This page informs you of our policies regarding the collection, use, and disclosure of Personal Information we receive from users of the Site.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
        <Breadcrumb items={[{ label: "Privacy Policy" }]} />

        <div className="mt-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-8 text-sm sm:text-base text-slate-600 leading-relaxed">
          <section className="space-y-3">
            <p>
              We use your Personal Information only for providing and improving the Site. By using the Site, you agree to the collection and use of information in accordance with this policy.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">
              Information Collection and Use
            </h2>
            <p>
              While using our Site, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you. Personally identifiable information may include, but is not limited to your name, email address, postal address, and phone number (&ldquo;Personal Information&rdquo;).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">Log Data</h2>
            <p>
              Like many site operators, we collect information that your browser sends whenever you visit our Site (&ldquo;Log Data&rdquo;). This Log Data may include information such as your computer&apos;s Internet Protocol (&ldquo;IP&rdquo;) address, browser type, browser version, the pages of our Site that you visit, the time and date of your visit, the time spent on those pages, and other statistics.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">Cookies</h2>
            <p>
              Cookies are files with a small amount of data, which may include an anonymous unique identifier. Cookies are sent to your browser from a web site and stored on your computer&apos;s hard drive. Like many sites, we use &ldquo;cookies&rdquo; to collect information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our Site.
            </p>
            <p>
              <strong className="text-slate-900">Comprehensive Approach:</strong> From keyword research and on-page optimization to link building and content marketing, we cover all aspects of SEO to maximize your online potential.
            </p>
            <p>
              <strong className="text-slate-900">Ongoing Support:</strong> SEO is not a one-time effort but an ongoing process. Our team provides continuous monitoring, reporting, and optimization to ensure your website remains competitive in search engine rankings.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">
              Changes to This Privacy Policy
            </h2>
            <p>
              This Privacy Policy is effective as of 28.08.2024 and will remain in effect except with respect to any changes in its provisions in the future, which will be in effect immediately after being posted on this page. We reserve the right to update or change our Privacy Policy at any time and you should check this Privacy Policy periodically. Your continued use of the Service after we post any modifications to the Privacy Policy on this page will constitute your acknowledgment of the modifications and your consent to abide and be bound by the modified Privacy Policy.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at{" "}
              <a
                href={`mailto:${companyInfo.contact.email}`}
                className="text-primary font-semibold hover:underline"
              >
                {companyInfo.contact.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>

      <CTASection />
    </main>
  );
}
