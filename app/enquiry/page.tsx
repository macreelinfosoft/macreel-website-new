"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { companyInfo } from "@/data/company";

export default function EnquiryPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    service: "Custom Software Development",
    budget: "Flexible / To be discussed",
    message: "",
    ndaRequired: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const servicesList = [
    "Custom Software Development",
    "Web Application Development",
    "Mobile App Development (Android & iOS)",
    "Enterprise Software & ERP Solutions",
    "E-Commerce & Digital Commerce Platforms",
    "Dedicated Engineering Team / Augmentation",
    "Software Modernization & Maintenance",
    "General Business Enquiry",
  ];

  const budgetOptions = [
    "Flexible / To be discussed",
    "Under ₹5 Lakhs ($2,500 - $6,000)",
    "₹5 Lakhs - ₹15 Lakhs ($6,000 - $18,000)",
    "₹15 Lakhs - ₹35 Lakhs ($18,000 - $45,000)",
    "₹35 Lakhs+ ($45,000+ Enterprise)",
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Full-Width Dark Banner Header */}
      <section className="w-full bg-soft-grid text-foreground py-12 sm:py-14 border-b border-primary-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Direct Business Enquiry
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
            Project Enquiry
          </h1>
          <div className="w-12 h-0.5 bg-primary mx-auto mt-4" />
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed">
            Have a project in mind or need software engineering expertise? Share your requirement below and we will respond within 24 business hours.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
        <Breadcrumb items={[{ label: "Project Enquiry" }]} />

        <div data-aos="fade-up" className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Enquiry Form */}
          <div className="lg:col-span-8 bg-white p-7 sm:p-10 rounded-xl border border-slate-200">
            {submitted ? (
              <div className="py-12 text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-xs">
                  <Icon name="check" size={32} />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                    Thank You for Your Enquiry!
                  </h2>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    We have successfully received your enquiry, <strong className="text-slate-900">{formData.fullName}</strong>. A dedicated solutions manager will review your note and contact you at <strong className="text-slate-900">{formData.email}</strong> shortly.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-left max-w-md mx-auto space-y-2.5 text-xs sm:text-sm">
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                    <span className="text-slate-500 font-medium">Service of Interest:</span>
                    <span className="font-bold text-slate-900 text-right">{formData.service}</span>
                  </div>
                  {formData.company && (
                    <div className="flex justify-between border-b border-slate-200 pb-2">
                      <span className="text-slate-500 font-medium">Company:</span>
                      <span className="font-bold text-slate-900 text-right">{formData.company}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                    <span className="text-slate-500 font-medium">Phone:</span>
                    <span className="font-bold text-slate-900 text-right">{formData.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">NDA Requested:</span>
                    <span className="font-bold text-slate-900">{formData.ndaRequired ? "Yes" : "No"}</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: "",
                        email: "",
                        phone: "",
                        company: "",
                        service: "Custom Software Development",
                        budget: "Flexible / To be discussed",
                        message: "",
                        ndaRequired: false,
                      });
                    }}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all"
                  >
                    Submit Another Enquiry
                  </button>
                  <Link
                    href="/"
                    className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-primary hover:bg-primary-hover transition-all"
                  >
                    Return to Home
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Rajesh Kumar"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Business Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="e.g. rajesh@company.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Company / Organization Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Macreel Technologies Ltd."
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Service Required *
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all bg-white font-medium"
                    >
                      {servicesList.map((service, idx) => (
                        <option key={idx} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Estimated Project Budget
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) =>
                        setFormData({ ...formData, budget: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all bg-white font-medium"
                    >
                      {budgetOptions.map((b, idx) => (
                        <option key={idx} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Project Overview / Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Briefly describe your business goals, target timelines, key technical requirements, or questions..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                  />
                </div>

                {/* NDA Checkbox */}
                <div className="flex items-center gap-2.5 pt-1">
                  <input
                    type="checkbox"
                    id="ndaCheckbox"
                    checked={formData.ndaRequired}
                    onChange={(e) =>
                      setFormData({ ...formData, ndaRequired: e.target.checked })
                    }
                    className="w-4 h-4 rounded text-primary border-slate-300 focus:ring-blue-500 cursor-pointer"
                  />
                  <label
                    htmlFor="ndaCheckbox"
                    className="text-xs text-slate-600 cursor-pointer select-none"
                  >
                    Please provide a Non-Disclosure Agreement (NDA) before our initial discussion.
                  </label>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-white bg-primary hover:bg-primary-hover transition-all shadow-md shadow-primary/20 hover:scale-[1.01] active:scale-[0.99]"
                  >
                    Submit Enquiry
                    <Icon name="arrow-right" size={16} />
                  </button>
                  <span className="block sm:inline sm:ml-4 mt-2 sm:mt-0 text-xs text-slate-500">
                    We value your confidentiality. No spam guaranteed.
                  </span>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Office & SLA Information */}
          <div className="lg:col-span-4 space-y-6">
            {/* Direct Contact Card */}
            <div className="bg-white p-7 rounded-3xl border border-slate-200/90 shadow-xs space-y-6">
              <h3 className="font-extrabold text-lg text-slate-900 border-b border-slate-100 pb-3">
                Corporate Office
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary-light text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Icon name="map-pin" size={18} />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-semibold">Address</strong>
                    <p className="mt-0.5 text-slate-600">
                      {companyInfo.contact.address.street},{" "}
                      {companyInfo.contact.address.city},{" "}
                      {companyInfo.contact.address.state} -{" "}
                      {companyInfo.contact.address.postalCode}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary-light text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Icon name="phone" size={18} />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-semibold">Call Us</strong>
                    <p className="mt-0.5">
                      <a href={`tel:${companyInfo.contact.phone}`} className="hover:text-primary transition-colors">
                        {companyInfo.contact.phone}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary-light text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Icon name="mail" size={18} />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-semibold">Mail Us</strong>
                    <p className="mt-0.5">
                      <a href={`mailto:${companyInfo.contact.email}`} className="hover:text-primary transition-colors">
                        {companyInfo.contact.email}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary-light text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Icon name="globe" size={18} />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-semibold">Website</strong>
                    <p className="mt-0.5">
                      <a
                        href={companyInfo.contact.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-primary transition-colors"
                      >
                        {companyInfo.contact.website}
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Response Assurance Card */}
            <div className="bg-primary-light border border-primary-border text-foreground p-7 rounded-xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Service Level Assurance
              </span>
              <h4 className="font-bold text-base text-slate-900">What Happens After You Submit?</h4>
              <ul className="space-y-2.5 text-xs text-slate-600 pt-1">
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary text-white font-bold flex items-center justify-center shrink-0 text-[10px]">
                    1
                  </span>
                  <span>Brief review by a designated senior technical consultant.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary text-white font-bold flex items-center justify-center shrink-0 text-[10px]">
                    2
                  </span>
                  <span>Initial outreach via email or phone within 24 business hours.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary text-white font-bold flex items-center justify-center shrink-0 text-[10px]">
                    3
                  </span>
                  <span>Mutual NDA execution & discovery discussion call.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
