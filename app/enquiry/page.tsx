"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { companyInfo } from "@/data/company";

export default function EnquiryPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    country: "India",
    serviceCategory: "Custom Software Development",
    selectedTechnologies: [".NET & C#", "React.js"],
    budgetRange: "₹5 Lakhs - ₹15 Lakhs ($6,000 - $18,000)",
    projectTimeline: "1 - 3 Months",
    projectScope: "",
    needNDA: true,
  });

  const availableTechs = [
    ".NET & C#",
    "React.js",
    "Node.js",
    "MongoDB",
    "MERN Stack",
    "MEAN Stack",
    "Angular",
    "Ionic",
    "React Native",
    "Android & iOS",
    "HTML/CSS/JS/jQuery",
  ];

  const handleTechToggle = (tech: string) => {
    if (formData.selectedTechnologies.includes(tech)) {
      setFormData({
        ...formData,
        selectedTechnologies: formData.selectedTechnologies.filter(
          (t) => t !== tech
        ),
      });
    } else {
      setFormData({
        ...formData,
        selectedTechnologies: [...formData.selectedTechnologies, tech],
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: "Project Enquiry" }]} />

        {/* Header */}
        <div className="mt-6 text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200 mb-3">
            Start Your Project
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Request a Project Consultation & Proposal
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Tell us about your technical requirements, desired features, and business timeline. Our enterprise architecture team will prepare a structured proposal within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Enquiry Form */}
          <div className="lg:col-span-8 bg-white p-8 sm:p-12 rounded-3xl border border-slate-200/90 shadow-xs">
            {submitted ? (
              <div className="py-12 text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-xs">
                  <Icon name="check" size={32} />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900">
                    Enquiry Successfully Received!
                  </h2>
                  <p className="text-xs uppercase font-bold tracking-widest text-blue-600 mt-1">
                    Enquiry ID: MAC-ENQ-{Math.floor(100000 + Math.random() * 900000)}
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-left max-w-lg mx-auto space-y-3 text-sm">
                  <div className="flex justify-between border-b border-slate-200/80 pb-2">
                    <span className="text-slate-500">Client / Company:</span>
                    <span className="font-bold text-slate-900">{formData.name} {formData.company && `(${formData.company})`}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/80 pb-2">
                    <span className="text-slate-500">Service:</span>
                    <span className="font-bold text-slate-900">{formData.serviceCategory}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/80 pb-2">
                    <span className="text-slate-500">Preferred Tech:</span>
                    <span className="font-bold text-blue-600 truncate max-w-xs">{formData.selectedTechnologies.join(", ")}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/80 pb-2">
                    <span className="text-slate-500">Budget Range:</span>
                    <span className="font-bold text-slate-900">{formData.budgetRange}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Target Timeline:</span>
                    <span className="font-bold text-slate-900">{formData.projectTimeline}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                  Our solutions architect is reviewing your specifications and will respond to{" "}
                  <strong className="text-slate-900">{formData.email}</strong> with an NDA and initial architectural roadmap within 24 business hours.
                </p>

                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200"
                  >
                    Submit Another Enquiry
                  </button>
                  <Link
                    href="/services"
                    className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700"
                  >
                    Explore Services
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7">
                {/* Step 1: Select Service */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    1. What Service Are You Looking For? *
                  </label>
                  <select
                    value={formData.serviceCategory}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        serviceCategory: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all bg-white font-medium"
                  >
                    <option>Custom Software Development (.NET / Enterprise)</option>
                    <option>Web Design & Development (React / Next.js / Angular)</option>
                    <option>Mobile App Development (Android, iOS, React Native, Ionic)</option>
                    <option>MERN / MEAN Stack Full-Stack Development</option>
                    <option>E-Commerce Portal & Marketplace Solutions</option>
                    <option>Cloud Infrastructure & DevOps (AWS / Azure)</option>
                    <option>Macreel CMS & Enterprise HRMS Solutions</option>
                    <option>UI / UX Design & Product Wireframing</option>
                    <option>Digital Marketing, SEO & Paid Media</option>
                  </select>
                </div>

                {/* Step 2: Preferred Technologies */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    2. Select Preferred Technologies (Optional)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {availableTechs.map((tech) => {
                      const isSelected = formData.selectedTechnologies.includes(tech);
                      return (
                        <button
                          key={tech}
                          type="button"
                          onClick={() => handleTechToggle(tech)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                            isSelected
                              ? "bg-blue-600 text-white shadow-xs"
                              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                          }`}
                        >
                          {isSelected ? "✓ " : "+ "}
                          {tech}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Project Scope */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    3. Project Description & Core Requirements *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe what you want to build: target users, key modules (e.g. auth, billing, reporting), and any existing legacy system you wish to integrate or migrate..."
                    value={formData.projectScope}
                    onChange={(e) =>
                      setFormData({ ...formData, projectScope: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
                  />
                </div>

                {/* Step 4: Budget & Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Estimated Budget Range
                    </label>
                    <select
                      value={formData.budgetRange}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          budgetRange: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all bg-white"
                    >
                      <option>Under ₹2 Lakhs ($2,500)</option>
                      <option>₹2 Lakhs - ₹5 Lakhs ($2,500 - $6,000)</option>
                      <option>₹5 Lakhs - ₹15 Lakhs ($6,000 - $18,000)</option>
                      <option>₹15 Lakhs - ₹35 Lakhs ($18,000 - $45,000)</option>
                      <option>₹35 Lakhs+ ($45,000+ Enterprise)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Target Launch Timeline
                    </label>
                    <select
                      value={formData.projectTimeline}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          projectTimeline: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all bg-white"
                    >
                      <option>Urgent (Within 1 Month)</option>
                      <option>1 - 3 Months</option>
                      <option>3 - 6 Months</option>
                      <option>6+ Months / Long Term</option>
                    </select>
                  </div>
                </div>

                {/* Step 5: Client Contact Details */}
                <div className="pt-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    4. Your Contact Details *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <input
                        required
                        type="text"
                        placeholder="Your Full Name *"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
                      />
                    </div>
                    <div>
                      <input
                        required
                        type="email"
                        placeholder="Work Email Address *"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
                    <div>
                      <input
                        required
                        type="tel"
                        placeholder="Phone / WhatsApp Number *"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        placeholder="Company / Organization Name"
                        value={formData.company}
                        onChange={(e) =>
                          setFormData({ ...formData, company: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* NDA Checkbox */}
                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="needNDA"
                    checked={formData.needNDA}
                    onChange={(e) =>
                      setFormData({ ...formData, needNDA: e.target.checked })
                    }
                    className="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500"
                  />
                  <label htmlFor="needNDA" className="text-xs text-slate-600 cursor-pointer">
                    Please send a Mutual Non-Disclosure Agreement (NDA) before our first technical call.
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20 hover:scale-[1.01] active:scale-[0.99]"
                >
                  <Icon name="arrow-right" size={18} />
                  Submit Project Enquiry & Request Quote
                </button>
              </form>
            )}
          </div>

          {/* Right Summary Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-7 rounded-3xl border border-slate-200/90 shadow-xs space-y-5">
              <h3 className="font-extrabold text-lg text-slate-900">
                What Happens Next?
              </h3>
              <div className="space-y-4 text-xs text-slate-600">
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0">
                    1
                  </span>
                  <div>
                    <strong className="text-slate-900 block">Requirement Review</strong>
                    Our tech leads examine your project scope and stack requirements.
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0">
                    2
                  </span>
                  <div>
                    <strong className="text-slate-900 block">Discovery Call & NDA</strong>
                    A 30-minute consultation to clarify architecture, milestones, and deliverable phases.
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0">
                    3
                  </span>
                  <div>
                    <strong className="text-slate-900 block">Proposal & Roadmap</strong>
                    We deliver a detailed quotation, sprint breakdown, and development timeline.
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white p-7 rounded-3xl shadow-xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                Direct Client Desk
              </span>
              <h4 className="font-bold text-base">Prefer a Quick Discussion?</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                You can also reach our corporate sales team directly by phone or email:
              </p>
              <div className="pt-2 text-xs text-blue-300 space-y-1.5 font-mono">
                <p className="flex items-center gap-2">
                  <Icon name="phone" size={14} />
                  {companyInfo.contact.phone}
                </p>
                <p className="flex items-center gap-2">
                  <Icon name="mail" size={14} />
                  {companyInfo.contact.email}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

