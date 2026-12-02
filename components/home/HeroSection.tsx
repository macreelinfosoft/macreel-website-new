import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";

export function HeroSection() {
  return (
    <section className="w-full relative overflow-hidden bg-primary-dark text-white">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[520px] lg:min-h-[580px]">
        {/* Left Colored Panel */}
        <div
          className="lg:col-span-6 relative z-10 flex items-center py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:pl-16 xl:pl-24 lg:pr-10"
          style={{
            background:
              "linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 100%)",
          }}
        >
          {/* Subtle Decorative Dots Near Curve */}
          <div className="hidden lg:block absolute right-0 bottom-0 w-44 h-44 bg-[radial-gradient(var(--color-primary-soft)_1.5px,transparent_1.5px)] [background-size:14px_14px] opacity-25 pointer-events-none" />

          <div className="max-w-xl mx-auto lg:mx-0 space-y-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary-muted">
              Custom Software &amp; Enterprise Solutions
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.15] text-white">
              Leading Software Development Company in Delhi-NCR
            </h1>

            <p className="text-sm sm:text-base text-primary-light/90 leading-relaxed">
              As a leading software development company in Noida, we combine innovation and technology to build scalable, secure, and user-friendly digital solutions for businesses worldwide.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <Link
                href="/enquiry"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded text-xs sm:text-sm font-bold text-primary-dark bg-white hover:bg-primary-light transition-colors shadow-sm"
              >
                Discover More
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center gap-3 group"
              >
                <span className="relative flex items-center justify-center w-12 h-12 rounded-full bg-white text-primary group-hover:scale-105 transition-transform shadow-sm ring-8 ring-white/15">
                  <Icon name="arrow-right" size={16} />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-primary-muted transition-colors">
                  Explore Services
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Right Photography Panel with Curved Left Edge */}
        <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-full bg-dark-bg">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
            alt="Macreel Software Engineering Team in Noida"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary-dark/25" />

          {/* Smooth Curved SVG Divider on Left Edge (Desktop) */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="hidden lg:block absolute inset-y-0 left-0 h-full w-24 xl:w-32 pointer-events-none z-10"
            aria-hidden="true"
          >
            <path
              d="M0,0 C45,25 45,75 0,100 L0,0 Z"
              fill="var(--color-primary)"
              opacity="0.35"
            />
            <path
              d="M0,0 C35,28 35,72 0,100 L0,0 Z"
              fill="var(--color-primary)"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
