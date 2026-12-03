"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { jobOpeningsData } from "@/data/careers";

export default function InterviewSchedulePage() {
  const [scheduled, setScheduled] = useState(false);
  const [bookingRef, setBookingRef] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "Senior .NET / C# Developer",
    interviewMode: "virtual", // 'virtual' | 'in-person'
    preferredDate: "2026-11-12",
    preferredTime: "11:00 AM - 12:00 PM",
    experienceYears: "3 - 5 Years",
    resumeUrl: "",
    currentNoticePeriod: "Immediate / 15 Days",
    notes: "",
  });

  const timeSlots = [
    "10:30 AM - 11:30 AM IST",
    "11:30 AM - 12:30 PM IST",
    "02:30 PM - 03:30 PM IST",
    "03:30 PM - 04:30 PM IST",
    "04:30 PM - 05:30 PM IST",
  ];

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingRef(String(Math.floor(100000 + Math.random() * 900000)));
    setScheduled(true);
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Full-Width Dark Banner Header */}
      <section className="w-full bg-soft-grid text-foreground py-12 sm:py-14 border-b border-primary-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Recruitment Portal
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
            Schedule Technical Interview
          </h1>
          <div className="w-12 h-0.5 bg-primary mx-auto mt-4" />
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed">
            Choose your preferred date, time slot, and interview format to connect directly with our engineering panel.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
        <Breadcrumb items={[{ label: "Interview Scheduling" }]} />

        <div data-aos="fade-up" className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Scheduling Form */}
          <div className="lg:col-span-8 bg-white p-8 sm:p-10 rounded-xl border border-slate-200">
            {scheduled ? (
              <div className="py-12 text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-xs">
                  <Icon name="check" size={32} />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900">
                    Interview Request Confirmed!
                  </h2>
                  <p className="text-xs uppercase font-bold tracking-widest text-primary mt-1">
                    Booking Reference: MAC-INT-{bookingRef}
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-left max-w-lg mx-auto space-y-3 text-sm">
                  <div className="flex justify-between border-b border-slate-200/80 pb-2">
                    <span className="text-slate-500">Candidate:</span>
                    <span className="font-bold text-slate-900">{formData.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/80 pb-2">
                    <span className="text-slate-500">Role:</span>
                    <span className="font-bold text-slate-900">{formData.position}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/80 pb-2">
                    <span className="text-slate-500">Scheduled Date:</span>
                    <span className="font-bold text-primary">{formData.preferredDate}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/80 pb-2">
                    <span className="text-slate-500">Time Slot:</span>
                    <span className="font-bold text-primary">{formData.preferredTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Interview Mode:</span>
                    <span className="font-bold capitalize text-slate-900">
                      {formData.interviewMode === "virtual"
                        ? "Google Meet Video Call"
                        : "In-Person (Noida Sector 63)"}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                  A calendar invite with the meeting link or venue details has been sent to{" "}
                  <strong className="text-slate-900">{formData.email}</strong>. Please ensure you have a stable connection and your development environment ready for live code review.
                </p>

                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={() => setScheduled(false)}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200"
                  >
                    Reschedule or Book Another Slot
                  </button>
                  <Link
                    href="/careers"
                    className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-primary hover:bg-primary-hover"
                  >
                    Return to Careers
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBooking} className="space-y-6">
                {/* Mode Selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    1. Select Preferred Interview Format *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label
                      onClick={() =>
                        setFormData({ ...formData, interviewMode: "virtual" })
                      }
                      className={`cursor-pointer p-4 rounded-2xl border transition-all flex items-start gap-3 ${
                        formData.interviewMode === "virtual"
                          ? "border-primary bg-primary-light/60 ring-2 ring-blue-500/20"
                          : "border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="interviewMode"
                        checked={formData.interviewMode === "virtual"}
                        onChange={() => {}}
                        className="mt-1 text-primary"
                      />
                      <div>
                        <div className="font-bold text-sm text-slate-900">
                          Virtual Video Call
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Google Meet / Microsoft Teams with live screen sharing
                        </p>
                      </div>
                    </label>

                    <label
                      onClick={() =>
                        setFormData({ ...formData, interviewMode: "in-person" })
                      }
                      className={`cursor-pointer p-4 rounded-2xl border transition-all flex items-start gap-3 ${
                        formData.interviewMode === "in-person"
                          ? "border-primary bg-primary-light/60 ring-2 ring-blue-500/20"
                          : "border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="interviewMode"
                        checked={formData.interviewMode === "in-person"}
                        onChange={() => {}}
                        className="mt-1 text-primary"
                      />
                      <div>
                        <div className="font-bold text-sm text-slate-900">
                          In-Person Interview
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          H 32, Sayadwad, Business Park, Sector - 63, Noida, Uttar Pradesh 201301
                        </p>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Candidate Info */}
                <div className="pt-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    2. Candidate Details *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        required
                        type="text"
                        placeholder="Your Full Name *"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <input
                        required
                        type="email"
                        placeholder="Email Address *"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                    <div>
                      <input
                        required
                        type="tel"
                        placeholder="Phone / WhatsApp Number *"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <select
                        value={formData.position}
                        onChange={(e) =>
                          setFormData({ ...formData, position: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                      >
                        {jobOpeningsData.map((j) => (
                          <option key={j.id} value={j.title}>
                            {j.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Date and Time Slot */}
                <div className="pt-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    3. Select Preferred Date & Time Slot *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] text-slate-500 mb-1 font-semibold">
                        Interview Date
                      </label>
                      <input
                        required
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            preferredDate: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-500 mb-1 font-semibold">
                        Available Time Slot
                      </label>
                      <select
                        value={formData.preferredTime}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            preferredTime: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                      >
                        {timeSlots.map((slot, idx) => (
                          <option key={idx} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Notice Period
                    </label>
                    <select
                      value={formData.currentNoticePeriod}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          currentNoticePeriod: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                    >
                      <option>Immediate Joiner</option>
                      <option>15 Days</option>
                      <option>30 Days</option>
                      <option>45 - 60 Days</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Resume Link (Google Drive / GitHub) *
                    </label>
                    <input
                      required
                      type="url"
                      placeholder="https://drive.google.com/..."
                      value={formData.resumeUrl}
                      onChange={(e) =>
                        setFormData({ ...formData, resumeUrl: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Primary Technical Expertise & Notes
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Briefly state your core framework proficiencies (e.g., C#, ASP.NET Core, React, Node.js, MongoDB, etc.)"
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-white bg-primary hover:bg-primary-hover transition-all shadow-md shadow-primary/20 hover:scale-[1.01] active:scale-[0.99]"
                >
                  <Icon name="check" size={18} />
                  Confirm and Book Technical Interview
                </button>
              </form>
            )}
          </div>

          {/* Right Information Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-7 rounded-3xl border border-slate-200/90 shadow-xs space-y-5">
              <h3 className="font-extrabold text-lg text-slate-900">
                Interview Process at Macreel
              </h3>
              <div className="space-y-4 text-xs text-slate-600">
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary-light text-primary-hover font-bold flex items-center justify-center shrink-0">
                    1
                  </span>
                  <div>
                    <strong className="text-slate-900 block">Initial Screening</strong>
                    15-minute call discussing your career background and salary expectations.
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary-light text-primary-hover font-bold flex items-center justify-center shrink-0">
                    2
                  </span>
                  <div>
                    <strong className="text-slate-900 block">Technical Evaluation</strong>
                    Live discussion on architecture, code patterns, and practical problem-solving.
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary-light text-primary-hover font-bold flex items-center justify-center shrink-0">
                    3
                  </span>
                  <div>
                    <strong className="text-slate-900 block">Managerial & Offer Round</strong>
                    Discussion with leadership, culture alignment, and offer rollout within 48 hours.
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary-light border border-primary-border text-foreground p-7 rounded-xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Direct HR Contact
              </span>
              <h4 className="font-bold text-base text-slate-900">Questions About Your Interview?</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Reach out to our talent acquisition desk directly if you need to reschedule or clarify any technical requirements:
              </p>
              <div className="pt-2 text-xs text-primary-hover space-y-1 font-mono font-semibold">
                <p>Email: sales@macreel.co.in</p>
                <p>Call Us: (+91) 8368648746</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
