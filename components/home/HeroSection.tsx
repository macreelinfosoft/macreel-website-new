import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";

export function HeroSection() {
  return (
    <section className="w-full py-12 sm:py-16 lg:py-20 bg-slate-50/80 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline, Narrative & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Subtle Origin Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-white text-slate-700 border border-slate-200 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              <span>Macreel Infosoft Pvt. Ltd. • Est. 2011 • Noida Sector 63</span>
            </div>

            {/* Clean, Non-Gimmicky Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Enterprise Software, Web &{" "}
              <span className="text-blue-600">Cloud Engineering.</span>
            </h1>

            {/* Crisp Description */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-2xl">
              We architect, build, and scale mission-critical custom software, high-performance web applications, and cross-platform mobile solutions with 100% in-house engineering accountability.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/enquiry"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-all"
              >
                Request Project Proposal
                <Icon name="arrow-right" size={15} />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 shadow-2xs transition-all"
              >
                Explore Services
              </Link>
            </div>

            {/* Understated Metrics Row */}
            <div className="pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <div className="text-2xl sm:text-3xl font-bold font-mono text-slate-900">
                  12+
                </div>
                <div className="text-xs text-slate-500 mt-0.5">Years in IT</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold font-mono text-blue-600">
                  650+
                </div>
                <div className="text-xs text-slate-500 mt-0.5">Delivered Projects</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold font-mono text-slate-900">
                  320+
                </div>
                <div className="text-xs text-slate-500 mt-0.5">Global Clients</div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean, Compact Visual Frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
                alt="Macreel Engineering Team"
                className="w-full h-72 sm:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

              {/* Minimal Bottom Trust Pill */}
              <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/80 shadow-sm flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-900">
                    ISO 9001:2015 Certified SDLC
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Dedicated In-House Engineers in Noida
                  </div>
                </div>
                <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
                  Verified
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
