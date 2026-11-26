"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { SectionHeading } from "@/components/common/SectionHeading";
import { jobOpeningsData, careerPerks } from "@/data/careers";

export default function CareersPage() {
  const [selectedDept, setSelectedDept] = useState<string>("All");
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [appliedRole, setAppliedRole] = useState<string>("Senior .NET / C# Developer");
  const [candidateName, setCandidateName] = useState("");
  const [candidateEmail, setCandidateEmail] = useState("");
  const [candidatePhone, setCandidatePhone] = useState("");
  const [candidateExp, setCandidateExp] = useState("3 Years");
  const [candidateResume, setCandidateResume] = useState("");
  const [candidateCover, setCandidateCover] = useState("");

  const departments = ["All", "Engineering", "Mobile", "Quality Assurance"];

  const filteredJobs =
    selectedDept === "All"
      ? jobOpeningsData
      : jobOpeningsData.filter((job) => job.department === selectedDept);

  const handleApply = (role: string) => {
    setAppliedRole(role);
    const formElement = document.getElementById("application-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    setApplicationSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: "Careers" }]} />

        {/* Hero Section */}
        <section className="mt-6 bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xs overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200 mb-4">
                Careers at Macreel Infosoft
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Build the Future of Enterprise Software With Us.
              </h1>
              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed">
                We are always on the lookout for passionate .NET engineers, MERN/MEAN stack developers, mobile app specialists, and UI/UX designers to join our growing innovation center in Noida, India.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#openings"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20"
                >
                  View Open Positions ({jobOpeningsData.length})
                  <Icon name="arrow-right" size={16} />
                </a>
                <Link
                  href="/interview-schedule"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 transition-all"
                >
                  <Icon name="briefcase" size={18} />
                  Schedule an Interview Directly
                </Link>
              </div>
            </div>

            {/* Visual Workplace Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 group">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80"
                  alt="Life at Macreel Infosoft"
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-white/60 shadow-md">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold text-slate-900">Engineering-First Work Culture</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Work With Us */}
        <section data-aos="fade-up" className="mt-14">
          <SectionHeading
            badge="Culture & Perks"
            title="Why Engineers Love Working at Macreel"
            subtitle="We foster an engineering-first environment with modern tech stacks, great team camaraderie, and rapid career acceleration."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {careerPerks.map((perk, idx) => (
              <div
                key={idx}
                className="bg-white p-7 rounded-2xl border border-slate-200/90 shadow-xs"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm mb-4">
                  0{idx + 1}
                </div>
                <h3 className="text-base font-bold text-slate-900">{perk.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {perk.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Current Job Openings */}
        <section id="openings" data-aos="fade-up" className="mt-20 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Join the Team
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Current Job Openings
              </h2>
            </div>

            {/* Department filters */}
            <div className="flex flex-wrap items-center gap-2">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setSelectedDept(dept)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedDept === dept
                      ? "bg-blue-600 text-white shadow-xs"
                      : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white p-7 rounded-3xl border border-slate-200/90 shadow-xs hover:border-blue-300 hover:shadow-md transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                        {job.department}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {job.type}
                      </span>
                      <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                        {job.openings} Openings
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{job.title}</h3>
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-2">
                      <Icon name="map-pin" size={14} />
                      {job.location} | Experience: {job.experience}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => handleApply(job.title)}
                      className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-xs"
                    >
                      Apply for Position
                    </button>
                    <Link
                      href={`/interview-schedule?role=${encodeURIComponent(job.title)}`}
                      className="px-5 py-2.5 rounded-xl text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-all"
                    >
                      Schedule Interview
                    </Link>
                  </div>
                </div>

                <div className="pt-5 space-y-4">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {job.description}
                  </p>

                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                      Key Qualifications:
                    </span>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-600">
                      {job.requirements.map((req, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2">
                          <Icon
                            name="check"
                            size={14}
                            className="text-emerald-500 shrink-0 mt-0.5"
                          />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {job.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Application Form Section */}
        <section id="application-form" className="mt-20 scroll-mt-24">
          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200/90 shadow-sm max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Direct Candidate Application
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                Apply for {appliedRole}
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Submit your profile directly to Macreel’s Human Resources and technical recruitment team.
              </p>
            </div>

            {applicationSubmitted ? (
              <div className="py-10 text-center space-y-4 bg-emerald-50 rounded-2xl border border-emerald-200 p-8">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <Icon name="check" size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Application Successfully Received!
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <span className="font-semibold text-slate-900">{candidateName}</span>. Our technical recruitment team will review your profile for the <strong>{appliedRole}</strong> role and contact you at <span className="font-semibold">{candidateEmail}</span>.
                </p>
                <div className="pt-2">
                  <Link
                    href={`/interview-schedule?name=${encodeURIComponent(candidateName)}&role=${encodeURIComponent(appliedRole)}`}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700"
                  >
                    Select an Interview Date & Slot
                    <Icon name="arrow-right" size={14} />
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitApplication} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Vikas Verma"
                      value={candidateName}
                      onChange={(e) => setCandidateName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="e.g. vikas.verma@example.com"
                      value={candidateEmail}
                      onChange={(e) => setCandidateEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={candidatePhone}
                      onChange={(e) => setCandidatePhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Applying For Position *
                    </label>
                    <select
                      value={appliedRole}
                      onChange={(e) => setAppliedRole(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all bg-white"
                    >
                      {jobOpeningsData.map((j) => (
                        <option key={j.id} value={j.title}>
                          {j.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Relevant Experience *
                    </label>
                    <select
                      value={candidateExp}
                      onChange={(e) => setCandidateExp(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all bg-white"
                    >
                      <option>1 - 2 Years</option>
                      <option>3 - 4 Years</option>
                      <option>5 - 7 Years</option>
                      <option>8+ Years</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Resume Link (Google Drive / LinkedIn / Portfolio) *
                  </label>
                  <input
                    required
                    type="url"
                    placeholder="https://drive.google.com/file/... or https://linkedin.com/in/..."
                    value={candidateResume}
                    onChange={(e) => setCandidateResume(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Brief Note / Key Projects Handled
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Mention primary frameworks, top projects, current notice period, and CTC expectations..."
                    value={candidateCover}
                    onChange={(e) => setCandidateCover(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20"
                  >
                    Submit Application
                    <Icon name="arrow-right" size={16} />
                  </button>
                  <Link
                    href="/interview-schedule"
                    className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
                  >
                    Want to pick an exact interview slot? Click here
                    <Icon name="arrow-right" size={14} />
                  </Link>
                </div>
              </form>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
