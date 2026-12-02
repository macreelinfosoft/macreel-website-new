import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/common/SectionHeading";
import { industryDomains } from "@/data/home";

export function IndustryDomains() {
  return (
    <section id="industries" className="py-20 bg-slate-50 border-b border-slate-200/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Domain Expertise"
          title="Industries We Engineer Solutions For"
          subtitle="Over 12+ years, we have built domain-specific enterprise software tailored to regulatory, operational, and user requirements across key sectors."
        />

        {/* Clean 3-Column Grid with Clearly Visible Industry Photos */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {industryDomains.map((domain, idx) => (
            <div key={domain.slug} className="flex flex-col justify-between group">
              <div>
                <Link
                  href={`/industries/${domain.slug}`}
                  className="block overflow-hidden rounded-xl bg-slate-200 aspect-[16/10]"
                >
                  <img
                    src={domain.image}
                    alt={domain.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                <div className="mt-4 flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-primary">
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">
                    <Link href={`/industries/${domain.slug}`}>{domain.name}</Link>
                  </h3>
                </div>

                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {domain.description}
                </p>

                <p className="mt-3 text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">Key Systems: </span>
                  {domain.solutions.join(" · ")}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between">
                <Link
                  href={`/industries/${domain.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary-hover"
                >
                  View Industry Solutions
                  <Icon name="arrow-right" size={14} />
                </Link>
                <Link
                  href={`/enquiry?service=${encodeURIComponent(domain.name)}`}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-900"
                >
                  Enquire
                </Link>
              </div>
            </div>
          ))}

          {/* 6th Balanced Consultation Item */}
          <div className="bg-primary-light border border-primary-border text-foreground rounded-xl p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                06 • Bespoke Engineering
              </p>
              <h3 className="mt-2 text-xl font-bold leading-snug text-slate-900">
                Have a Specialized Industry Workflow?
              </h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Our senior architects design custom software, portals, and ERP integrations around your exact operational rules and compliance needs.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-primary-border">
              <Link
                href="/enquiry"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary-hover"
              >
                Schedule Technical Discovery
                <Icon name="arrow-right" size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default IndustryDomains;
