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
    <section className="relative overflow-hidden py-16 sm:py-20 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl mx-4 sm:mx-6 lg:mx-auto max-w-7xl my-12 shadow-2xl">
      <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
      <div className="relative px-6 sm:px-12 lg:px-16 text-center max-w-4xl mx-auto">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-400/30 mb-4">
          Start Your Project With Us
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
          {title}
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={buttonLink}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-slate-900 bg-white hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
          >
            {buttonText}
            <Icon name="arrow-right" size={18} />
          </Link>
          <Link
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 transition-all"
          >
            Explore All Services
          </Link>
        </div>
      </div>
    </section>
  );
}

