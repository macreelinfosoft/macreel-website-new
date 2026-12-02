import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";

export function HeroSection() {
  return (
    <section
      className="w-full py-12 sm:py-16 lg:py-14 border-b border-slate-200/80"
      style={{
        background:
          "radial-gradient(circle at 75% 60%, color-mix(in srgb, var(--color-primary) 16%, transparent) 0%, transparent 50%), radial-gradient(circle at 20% 20%, color-mix(in srgb, var(--color-primary-muted) 22%, transparent) 0%, transparent 40%), linear-gradient(180deg, #fafafa 0%, #f4f4f5 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline, Narrative & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Custom Software Development Company • Est. 2011 • Noida Sector 63
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Custom Software &amp;{" "}
              <span className="text-primary">Web App Development.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              We design, build, and scale mission-critical custom software, high-performance web applications, and mobile apps with 100% in-house software engineering accountability.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/enquiry"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm text-white bg-primary hover:bg-primary-hover shadow-sm transition-colors"
              >
                Request Project Proposal
                <Icon name="arrow-right" size={15} />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 transition-colors"
              >
                Explore Services
              </Link>
            </div>

            <div className="pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <div className="text-2xl sm:text-3xl font-bold font-mono text-slate-900">
                  12+
                </div>
                <div className="text-xs text-slate-500 mt-0.5">Years in IT</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold font-mono text-primary">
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

          {/* Right Column: Clearly Visible Hero Graphic */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <img
              src="/assets/hero-right.png"
              alt="Macreel Engineering Team"
              className="w-full h-auto object-contain animate-float"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
