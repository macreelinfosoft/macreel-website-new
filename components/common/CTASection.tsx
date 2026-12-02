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
  subtitle = "Partner with Macreel Infosoft's expert software engineers, developers, and system architects to transform your business vision into reality.",
  buttonText = "Schedule a Free Consultation",
  buttonLink = "/contact",
}: CTASectionProps) {
  return (
    <section className="w-full relative overflow-hidden py-16 sm:py-20 bg-primary-light border-t border-primary-border text-foreground">
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
          Start Your Project With Us
        </p>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-slate-900">
          {title}
        </h2>
        <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={buttonLink}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg text-sm font-bold text-white bg-primary hover:bg-primary-hover transition-colors shadow-xs"
          >
            {buttonText}
            <Icon name="arrow-right" size={16} />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 transition-colors"
          >
            Explore All Services
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
