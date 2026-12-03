import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";

export function AchievementsSection() {
  const highlights = [
    {
      value: "01",
      label: "Best IT Solutions",
      detail: "Innovative, cutting-edge technologies with user-friendly, customized solutions.",
      icon: "cpu",
    },
    {
      value: "02",
      label: "Professional Staff",
      detail: "Highly qualified team collaborating seamlessly with a focus on quality.",
      icon: "users",
    },
    {
      value: "03",
      label: "Modern Infrastructure",
      detail: "State-of-the-art infrastructure in Noida Sector 63 for full-cycle delivery.",
      icon: "briefcase",
    },
    {
      value: "04",
      label: "24/7 Support",
      detail: "Reliable assistance around the clock to ensure client satisfaction.",
      icon: "shield",
    },
    {
      value: "05",
      label: "Affordable Price",
      detail: "Budget-friendly solutions without compromising on engineering quality.",
      icon: "star",
    },
    {
      value: "06",
      label: "Tailored Scalability",
      detail: "Solutions that grow with your business as your requirements evolve.",
      icon: "globe",
    },
  ];

  return (
    <section className="py-20 bg-soft-grid border-y border-primary-border/60 text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Summary */}
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Top Features for Your Business Success
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-slate-900">
              Proven Excellence Built Over{" "}
              <span className="text-primary">12+ Years.</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Macreel Infosoft delivers top-notch IT solutions with a focus on cutting-edge technology, user-centric design, scalable architecture, robust security, and transparent processes.
            </p>

            <div className="pt-4 border-t border-slate-200/80 space-y-3">
              <p className="text-xs text-slate-500">
                Registered Enterprise:{" "}
                <strong className="text-slate-900">Macreel Infosoft Pvt. Ltd.</strong>{" "}
                • Sector 63, Noida (UP)
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-primary hover:text-primary-hover transition-colors"
              >
                Explore About Macreel Infosoft
                <Icon name="arrow-right" size={14} />
              </Link>
            </div>
          </div>

          {/* Right 3x2 Top-Ruled Highlights Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-10">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="border-t-2 border-primary-border hover:border-primary pt-5 transition-colors group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xl sm:text-2xl font-black font-mono text-slate-900 group-hover:text-primary transition-colors">
                    {item.value}
                  </span>
                  <span className="text-primary/80 group-hover:text-primary transition-colors">
                    <Icon name={item.icon} size={20} strokeWidth={1.75} />
                  </span>
                </div>
                <div className="text-sm font-bold text-slate-900">
                  {item.label}
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AchievementsSection;
