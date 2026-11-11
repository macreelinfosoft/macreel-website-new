import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";

export function CompanyIntro() {
  return (
    <section className="py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Visual Staggered Photo Composition */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative">
              {/* Primary Background Image */}
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                  alt="Macreel Engineering Team Discussion"
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </div>

              {/* Overlapping Secondary Image */}
              <div className="hidden sm:block absolute -bottom-8 -right-6 w-48 sm:w-56 h-36 sm:h-44 rounded-2xl overflow-hidden border-4 border-white shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80"
                  alt="Software Architecture Development"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute top-6 left-6 p-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-xl max-w-xs">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                    <Icon name="shield" size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">12+ Years in Business</div>
                    <div className="text-xs text-slate-500">Founded 2011 • Sector 63, Noida</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Capability Pillars */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              Company Introduction • Established 2011
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              An Agile Software Partner Committed to Engineering Rigor.
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Based in Noida Electronic City (Delhi-NCR), <strong className="text-slate-900 font-semibold">Macreel Infosoft Pvt. Ltd.</strong> delivers custom digital platforms, high-throughput web applications, and enterprise software designed to eliminate operational bottlenecks.
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Over 12+ years, we have grown into a multidisciplinary software agency trusted by 300+ clients across India and internationally. Every sprint is delivered with clean architecture, strict non-disclosure protections, and dedicated in-house technical leadership.
            </p>

            {/* 3 Value Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs mb-2.5">
                  <Icon name="users" size={16} />
                </div>
                <div className="font-bold text-sm text-slate-900">100% In-House</div>
                <p className="text-xs text-slate-500 mt-1">Zero third-party outsourcing. Full accountability from start to finish.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs mb-2.5">
                  <Icon name="code" size={16} />
                </div>
                <div className="font-bold text-sm text-slate-900">Scalable Tech</div>
                <p className="text-xs text-slate-500 mt-1">Microsoft .NET, React, and robust database architectures built for heavy enterprise scale.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs mb-2.5">
                  <Icon name="shield" size={16} />
                </div>
                <div className="font-bold text-sm text-slate-900">IP & NDA Security</div>
                <p className="text-xs text-slate-500 mt-1">100% source code ownership transfer upon project completion.</p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20"
              >
                Read Our Story & Leadership
                <Icon name="arrow-right" size={14} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all"
              >
                Visit Our Corporate Office
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CompanyIntro;
