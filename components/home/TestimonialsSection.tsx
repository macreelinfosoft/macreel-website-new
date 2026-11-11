import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/common/SectionHeading";
import { clientTestimonials } from "@/data/home";

export function TestimonialsSection() {
  const featured = clientTestimonials[0];
  const others = clientTestimonials.slice(1);

  return (
    <section className="w-full py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Client Endorsements"
          title="What Enterprise Leaders Say About Macreel"
          subtitle="Direct feedback from vice presidents of engineering, startup founders, and heads of product who trust Macreel Infosoft with mission-critical systems."
        />

        {/* Editorial Spotlight Layout (Replaces repetitive 3-card grid) */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Featured Spotlight (7 Cols) */}
          <div className="lg:col-span-7 bg-slate-900 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden flex flex-col justify-between shadow-2xl">
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold tracking-wider uppercase text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-400/20">
                  Featured Case Partnership
                </span>
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(featured.rating)].map((_, i) => (
                    <Icon key={i} name="star" size={16} />
                  ))}
                  <span className="text-xs font-bold font-mono ml-1 text-white">5.0 / 5.0</span>
                </div>
              </div>

              <blockquote className="text-xl sm:text-2xl font-medium leading-relaxed text-slate-100 font-serif">
                &ldquo;{featured.quote}&rdquo;
              </blockquote>
            </div>

            <div className="relative mt-8 pt-6 border-t border-slate-800 flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-blue-500/40 shrink-0">
                  <img
                    src={featured.avatar}
                    alt={featured.clientName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-black text-base text-white">{featured.clientName}</div>
                  <div className="text-xs font-semibold text-blue-400">{featured.designation}</div>
                  <div className="text-xs text-slate-400">{featured.company} • {featured.industry}</div>
                </div>
              </div>

              <span className="text-xs font-bold text-slate-400 bg-white/5 px-3 py-1.5 rounded-xl border border-white/10">
                Verified Enterprise Client
              </span>
            </div>
          </div>

          {/* Secondary Reviews Stack (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {others.map((t) => (
              <div
                key={t.id}
                className="flex-1 bg-slate-50 p-7 rounded-3xl border border-slate-200/90 shadow-xs flex flex-col justify-between hover:border-blue-300 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(t.rating)].map((_, i) => (
                        <Icon key={i} name="star" size={14} />
                      ))}
                    </div>
                    <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                      {t.industry}
                    </span>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/70 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-300 shrink-0">
                    <img
                      src={t.avatar}
                      alt={t.clientName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-xs text-slate-900">{t.clientName}</div>
                    <div className="text-[11px] text-slate-500">
                      {t.designation}, <span className="font-semibold text-slate-700">{t.company}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Global Delivery Endorsement Strip */}
        <div className="mt-14 p-6 rounded-2xl bg-slate-50 border border-slate-200/90 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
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
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-xs"
          >
            Become Our Next Success Story
            <Icon name="arrow-right" size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
