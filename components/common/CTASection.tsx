import React from "react";
import Link from "next/link";

interface CTASectionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonLink?: string;
}

export function CTASection({
  eyebrow = "// We Carry More Than Just Good Coding Skills",
  title = "Let's Build Your Software!",
  subtitle,
  buttonText = "Contact Us",
  buttonLink = "/contact",
}: CTASectionProps) {
  return (
    <section
      className="w-full relative overflow-hidden py-16 sm:py-20 text-white"
      style={{ backgroundColor: "color-mix(in srgb, var(--color-primary) 50%, #64748b)" }}
    >
      {/* Background Team Photography with Soft Teal-Slate Tint */}
      <img
        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80"
        alt="Macreel Engineering Team"
        className="absolute inset-0 w-full h-full object-cover object-center grayscale opacity-35 mix-blend-multiply"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, color-mix(in srgb, var(--color-primary) 55%, #475569) 0%, color-mix(in srgb, var(--color-primary) 35%, #64748b) 100%)",
          opacity: 0.1,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium tracking-wide text-white/90">
            {eyebrow}
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 text-sm sm:text-base text-white/85 leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        <Link
          href={buttonLink}
          className="inline-flex items-center justify-center px-8 py-4 border border-white/85 text-xs font-bold uppercase tracking-widest text-white hover:bg-white hover:text-primary transition-colors shrink-0 self-start md:self-auto"
        >
          {buttonText}
        </Link>
      </div>
    </section>
  );
}

export default CTASection;
