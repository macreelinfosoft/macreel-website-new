"use client";

import React, { useState } from "react";
import { Icon } from "@/components/icons";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { companyInfo } from "@/data/company";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Custom Software Development",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Full-Width Dark Banner Header */}
      <section className="w-full bg-primary-light/70 text-foreground py-12 sm:py-14 border-b border-primary-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Get In Touch
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
            Contact Us
          </h1>
          <div className="w-12 h-0.5 bg-primary mx-auto mt-4" />
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed">
            Have an RFP, custom software requirement, or technical question? Reach out to our solutions consultants for an initial discussion within 24 hours.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
        <Breadcrumb items={[{ label: "Contact Us" }]} />

        <div data-aos="fade-up" className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-xl border border-slate-200">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <Icon name="check" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  Thank You for Reaching Out!
                </h3>
                <p className="text-slate-600 max-w-md mx-auto text-sm">
                  Our engineering lead has received your message and will contact you at{" "}
                  <span className="font-semibold text-slate-900">{formData.email || "your email"}</span>{" "}
                  shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 rounded-xl text-xs font-bold text-primary bg-primary-light hover:bg-primary-light"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Work Email *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="e.g. rahul@company.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Service Required
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                    >
                      <option>Custom Software Development</option>
                      <option>Web Design & Development</option>
                      <option>Mobile App Development</option>
                      <option>E-Commerce Solutions</option>
                      <option>Enterprise ERP & Custom Systems</option>
                      <option>Enterprise CMS & HRMS</option>
                      <option>UI / UX Design</option>
                      <option>Digital Marketing & SEO</option>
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
                    placeholder="Tell us about your project requirements, expected timeline, and target audience..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold text-white bg-primary hover:bg-primary-hover transition-all shadow-md shadow-primary/20 hover:scale-[1.01] active:scale-[0.99]"
                >
                  Send Inquiry & Request Consultation
                  <Icon name="arrow-right" size={16} />
                </button>
              </form>
            )}
          </div>

          {/* Contact Details & Office */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-xs space-y-6 overflow-hidden">
              {/* Office Visual */}
              <div className="relative rounded-2xl overflow-hidden h-44 w-full shadow-xs">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
                  alt="Macreel Corporate Office Hub - Noida Electronic City"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-base/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Icon name="map-pin" size={14} className="text-primary-soft" />
                    Sector 63, Noida • Electronic City Metro
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-extrabold text-slate-900">
                Corporate Office
              </h3>

              <div className="space-y-5 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-light text-primary flex items-center justify-center shrink-0">
                    <Icon name="map-pin" size={20} />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-sm">
                      {companyInfo.fullName}
                    </div>
                    <p className="mt-1 text-slate-600">
                      {companyInfo.contact.address.street},{" "}
                      {companyInfo.contact.address.city},{" "}
                      {companyInfo.contact.address.state} -{" "}
                      {companyInfo.contact.address.postalCode},{" "}
                      {companyInfo.contact.address.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-light text-primary flex items-center justify-center shrink-0">
                    <Icon name="phone" size={20} />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-sm">
                      Direct Phone Lines
                    </div>
                    <div className="mt-1 space-y-0.5">
                      <p>
                        <a
                          href={`tel:${companyInfo.contact.phone}`}
                          className="hover:text-primary"
                        >
                          {companyInfo.contact.phone}
                        </a>
                      </p>
                      <p>
                        <a
                          href={`tel:${companyInfo.contact.phoneSecondary}`}
                          className="hover:text-primary"
                        >
                          {companyInfo.contact.phoneSecondary}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-light text-primary flex items-center justify-center shrink-0">
                    <Icon name="mail" size={20} />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-sm">
                      Email Inquiries
                    </div>
                    <div className="mt-1 space-y-0.5">
                      <p>
                        <a
                          href={`mailto:${companyInfo.contact.email}`}
                          className="hover:text-primary"
                        >
                          {companyInfo.contact.email}
                        </a>
                      </p>
                      <p>
                        <a
                          href={`mailto:${companyInfo.contact.supportEmail}`}
                          className="hover:text-primary"
                        >
                          {companyInfo.contact.supportEmail}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary-light border border-primary-border text-foreground p-7 rounded-xl">
              <span className="text-xs uppercase font-bold tracking-wider text-primary">
                Fast Turnaround
              </span>
              <h4 className="text-lg font-bold mt-1 text-slate-900">
                24-Hour SLA for Inquiries
              </h4>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                We review technical briefs promptly and provide architectural evaluations, NDAs if required, and a ballpark estimate within 1 business day.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
