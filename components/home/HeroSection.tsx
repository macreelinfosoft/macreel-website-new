import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";

const heroServices = [
  {
    label: "Custom Software",
    icon: "software",
    href: "/services/custom-software-development",
  },
  {
    label: "Web Development",
    icon: "web",
    href: "/services/web-development",
  },
  {
    label: "Mobile Apps",
    icon: "mobile",
    href: "/services/mobile-app-development",
  },
  {
    label: "UI / UX Design",
    icon: "design",
    href: "/services/ui-ux-design",
  },
  {
    label: "Enterprise ERP",
    icon: "enterprise",
    href: "/services/enterprise-solutions",
  },
];

export function HeroSection() {
  return (
    <section className="w-full relative overflow-hidden bg-dark-base text-white min-h-[560px] lg:min-h-[620px] flex items-center">
      {/* Full-Bleed Background Photography */}
      <img
        src="/assets/hero.jpg"
        alt="Macreel Software Engineering Team in Noida"
        className="absolute inset-0 w-full h-full object-cover grayscale-[20%]"
      />
      <div className="absolute inset-0 bg-black/40" />

      {/* Centered Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 text-center w-full">
        <p className="text-xs sm:text-sm font-medium tracking-wider text-white/90">
          {" Leading Software Development Company in Delhi-NCR"}
        </p>

        <h1 className="mt-3 text-4xl sm:text-5xl lg:text-5xl font-black tracking-tight uppercase leading-[1.08] text-white">
          Custom Software
          <br />
          &amp; Enterprise Systems
        </h1>

        <p className="mt-4 max-w-2xl mx-auto text-xs sm:text-sm text-white/80 leading-relaxed">
          As a leading software development company in Noida, we combine innovation and technology to build scalable, secure, and user-friendly digital solutions for businesses worldwide.
        </p>

        {/* 5 Translucent Service Tiles */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 max-w-4xl mx-auto">
          {heroServices.map((item, idx) => (
            <Link
              key={item.href}
              href={item.href}
              className={`border border-white/35 bg-white/5 hover:bg-primary/25 hover:border-primary-soft backdrop-blur-[2px] px-4 py-6 flex flex-col items-center justify-center gap-3 transition-all group ${idx === 4 ? "col-span-2 sm:col-span-1" : ""
                }`}
            >
              <span className="text-primary-soft group-hover:scale-110 transition-transform">
                <Icon name={item.icon} size={25} strokeWidth={2.0} />
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-white text-center leading-snug">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
