import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";

export function CompanyIntro() {
  return (
    <section className="py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Clearly Visible Editorial Photo */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="overflow-hidden rounded-xl bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                alt="Macreel Engineering Team Discussion"
                className="w-full h-80 sm:h-96 object-cover"
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-slate-500 border-t border-slate-200 pt-3">
              <span className="font-semibold text-slate-800">Macreel Infosoft Pvt. Ltd.</span>
              <span>Est. 2011 • Sector 63, Noida</span>
            </div>
          </div>

          {/* Right Column: Narrative & Clean Left-Accented Pillars */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Company Introduction • Established 2011
            </p>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              An Agile Software Partner Committed to Engineering Rigor.
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Based in Noida Electronic City (Delhi-NCR),{" "}
              <strong className="text-slate-900 font-semibold">Macreel Infosoft Pvt. Ltd.</strong>{" "}
              delivers custom digital platforms, high-throughput web applications, and enterprise software designed to eliminate operational bottlenecks.
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Over 12+ years, we have grown into a multidisciplinary software company trusted by 320+ clients across India and internationally. Every sprint is delivered with clean architecture, strict non-disclosure protections, and dedicated in-house technical leadership.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-slate-200">
              <div className="border-l-2 border-primary pl-4">
                <div className="font-bold text-sm text-slate-900">100% In-House</div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Zero third-party outsourcing. Full accountability from start to finish.
                </p>
              </div>

              <div className="border-l-2 border-slate-300 pl-4">
                <div className="font-bold text-sm text-slate-900">Scalable Tech</div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Microsoft .NET, React, and robust databases built for enterprise scale.
                </p>
              </div>

              <div className="border-l-2 border-slate-300 pl-4">
                <div className="font-bold text-sm text-slate-900">IP &amp; NDA Security</div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  100% source code ownership transfer upon project completion.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-xs sm:text-sm text-white bg-primary hover:bg-primary-hover transition-colors"
              >
                Read Our Story &amp; Leadership
                <Icon name="arrow-right" size={14} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700 hover:text-primary transition-colors"
              >
                Visit Our Corporate Office
                <Icon name="arrow-right" size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CompanyIntro;
