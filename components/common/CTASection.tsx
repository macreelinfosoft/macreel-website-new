import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonLink?: string;
}

export function CTASection({
  title = "Ready to Build Your Next Digital Product?",
  subtitle = "Partner with Macreel Infosoft's expert software engineers, cloud architects, and digital strategists to transform your business vision into reality.",
  buttonText = "Schedule a Free Consultation",
  buttonLink = "/contact",
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden py-8 sm:py-10 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white rounded-2xl sm:rounded-3xl mx-4 sm:mx-6 lg:mx-auto max-w-7xl my-8 sm:my-10 shadow-xl border border-blue-900/40">
      <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:20px_20px] opacity-15 pointer-events-none" />
      <div className="relative px-5 sm:px-10 text-center max-w-3xl mx-auto">
        <span className="inline-block px-3 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-blue-500/15 text-blue-300 border border-blue-400/25 mb-2.5">
          Start Your Project With Us
        </span>
        <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
          {title}
        </h2>
        <p className="mt-2.5 text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
          {subtitle}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={buttonLink}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-900 bg-white hover:bg-blue-50 transition-all shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.99]"
          >
            {buttonText}
            <Icon name="arrow-right" size={15} />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 transition-all backdrop-blur-xs"
          >
            Explore All Services
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
