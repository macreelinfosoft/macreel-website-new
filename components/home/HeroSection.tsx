import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";

export function HeroSection() {
  return (
    <section
      className="w-full py-12 sm:py-16 lg:py-10 border-b border-slate-200/80"
      style={{
        background:
          "radial-gradient(circle at 75% 60%, rgba(59, 130, 246, 0.18) 0%, transparent 50%), radial-gradient(circle at 20% 20%, rgba(147, 197, 253, 0.25) 0%, transparent 40%), linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline, Narrative & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Subtle Origin Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-white text-slate-700 border border-slate-200 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              <span>Software Development Company • Est. 2011 • Noida Sector 63</span>
            </div>

            {/* Clean, Non-Gimmicky Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Custom Software &{" "}
              <span className="text-blue-600">Web App Development.</span>
            </h1>

            {/* Crisp Description */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-2xl">
              We design, build, and scale mission-critical custom software, high-performance web applications, and mobile apps with 100% in-house software engineering accountability.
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
            <div className="relative">
              <img
                src="/assets/hero-right.png"
                alt="Macreel Engineering Team"
                className="w-full object-cover animate-float"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
