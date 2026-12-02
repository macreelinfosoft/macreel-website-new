import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { servicesData } from "@/data/services";

export function ServicesOverview() {
  return (
    <section className="py-20 bg-soft-white text-foreground border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              {' Our Service'}
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
              We Offer a Wide Variety of IT Services
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded text-xs font-bold uppercase tracking-wider text-white bg-primary hover:bg-primary-hover transition-colors shrink-0 self-start sm:self-auto"
          >
            All Services
          </Link>
        </div>

        {/* Clean Cardless 3x2 Icon + Text Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
          {servicesData.slice(0, 6).map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.slug}`}
              className="flex items-start gap-5 group"
            >
              <div className="text-primary shrink-0 mt-1 group-hover:scale-110 transition-transform">
                <Icon name={service.iconName} size={36} strokeWidth={1.5} />
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesOverview;
