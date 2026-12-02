import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/common/SectionHeading";
import { clientTestimonials } from "@/data/home";

export function TestimonialsSection() {
  const featured = clientTestimonials[0];
  const others = clientTestimonials.slice(1);

  return (
    <section className="w-full py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Client Endorsements"
          title="What Enterprise Leaders Say About Macreel"
          subtitle="Direct feedback from vice presidents of engineering, startup founders, and heads of product who trust Macreel Infosoft with mission-critical systems."
        />

        {/* Clean Editorial Endorsement Layout (No Heavy Cards) */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Featured Quote (Left 7 Cols) */}
          <div className="lg:col-span-7 border-l-4 border-primary bg-slate-50/80 p-8 sm:p-10">
            <div className="flex items-center justify-between gap-4 mb-5">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Featured Enterprise Partnership
              </span>
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(featured.rating)].map((_, i) => (
                  <Icon key={i} name="star" size={14} />
                ))}
                <span className="text-xs font-bold font-mono ml-1 text-slate-700">
                  5.0
                </span>
              </div>
            </div>

            <blockquote className="text-lg sm:text-2xl font-medium leading-relaxed text-slate-900">
              &ldquo;{featured.quote}&rdquo;
            </blockquote>

            <div className="mt-8 pt-6 border-t border-slate-200 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-300 shrink-0">
                <img
                  src={featured.avatar}
                  alt={featured.clientName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="font-bold text-sm text-slate-900">
                  {featured.clientName}
                </div>
                <div className="text-xs text-slate-600">
                  {featured.designation}, {featured.company} • {featured.industry}
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Endorsements (Right 5 Cols - Hairline Dividers) */}
          <div className="lg:col-span-5 divide-y divide-slate-200 border-y border-slate-200">
            {others.map((t) => (
              <div key={t.id} className="py-6 first:pt-2 last:pb-2">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                    {t.industry}
                  </span>
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <Icon key={i} name="star" size={12} />
                    ))}
                  </div>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="mt-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-200 shrink-0">
                    <img
                      src={t.avatar}
                      alt={t.clientName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-xs text-slate-900">
                      {t.clientName}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {t.designation}, {t.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clean Bottom Trust Strip */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="font-bold text-sm text-slate-900">
              Trusted by 320+ Organizations Across 12+ Years
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              Audited 98% milestone SLA compliance backed by standardized ISO 9001:2015 engineering procedures.
            </p>
          </div>
          <Link
            href="/enquiry"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-primary hover:text-primary-hover shrink-0"
          >
            Start Your Project With Us
            <Icon name="arrow-right" size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
