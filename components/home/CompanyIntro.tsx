import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";

const coreAreas = [
  { label: "Website Design & Development", icon: "web" },
  { label: "Custom Software Development", icon: "software" },
  { label: "Mobile App Development", icon: "mobile" },
  { label: "Digital Marketing", icon: "marketing" },
];

export function CompanyIntro() {
  return (
    <section className="py-20 bg-soft-glow border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual + 4 Core Practice Areas */}
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-6">
            <div className="overflow-hidden rounded-xl bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                alt="Macreel Engineering Team Discussion"
                className="w-full h-72 sm:h-80 object-cover"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-200">
              {coreAreas.map((area) => (
                <div key={area.label} className="flex items-start gap-2.5 pt-2">
                  <span className="text-primary shrink-0 mt-0.5">
                    <Icon name={area.icon} size={16} />
                  </span>
                  <span className="text-xs font-bold text-slate-800 leading-snug">
                    {area.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Narrative */}
          <div className="lg:col-span-7 space-y-5 order-1 lg:order-2">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              About Macreel Infosoft
            </p>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              The Best Software Development Company with{" "}
              <span className="text-primary">12+ Years of Experience</span>
            </h2>

            <div className="space-y-3.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              <p>
                <strong className="text-slate-900 font-semibold">
                  Macreel Infosoft Pvt. Ltd.
                </strong>{" "}
                is a leading software development company in Delhi NCR, India, recognized for delivering innovative IT solutions across Website Design &amp; Development, Software Development, Mobile App Development, and Digital Marketing.
              </p>

              <p>
                With over a decade of experience in Noida, we focus on creating scalable, secure, and user-friendly digital solutions tailored to your business goals—backed by engaging UI design, swift delivery, and seamless post-launch support.
              </p>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-5 border-t border-slate-200">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-xs sm:text-sm text-white bg-primary hover:bg-primary-hover transition-colors"
              >
                Read Our Story &amp; Leadership
                <Icon name="arrow-right" size={14} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700 hover:text-primary transition-colors"
              >
                Visit Our Corporate Office
                <Icon name="arrow-right" size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CompanyIntro;
