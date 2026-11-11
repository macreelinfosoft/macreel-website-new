import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { companyInfo } from "@/data/company";

export function OfficeLocation() {
  return (
    <section className="w-full py-24 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Visual Office Photography */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white bg-slate-900 group">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80"
                alt="Macreel Corporate Headquarters - Electronic City, Noida"
                className="w-full h-84 sm:h-[440px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                    Corporate Headquarters & Delivery Center
                  </span>
                </div>
                <div className="text-base font-bold">
                  Sector 63, Noida (Delhi-NCR), Uttar Pradesh
                </div>
              </div>
            </div>
          </div>

          {/* Office Details & Visiting Information */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-800 border border-blue-200">
              Infrastructure & Operations
            </span>

            <h3 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Our Modern Innovation Hub in Noida Sector 63
            </h3>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Macreel Infosoft operates from our dedicated software engineering hub located in Noida Electronic City. Equipped with redundant fiber connectivity, isolated staging and testing sandboxes, and collaborative architectural war-rooms, our facility powers our 50+ engineers, product managers, and UI/UX designers.
            </p>

            {/* Direct Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Icon name="map-pin" size={18} />
                </div>
                <div>
                  <strong className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                    Registered Address
                  </strong>
                  <span className="text-sm font-semibold text-slate-800 leading-snug">
                    {companyInfo.contact.address.street}, {companyInfo.contact.address.city}, {companyInfo.contact.address.state}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Icon name="phone" size={18} />
                </div>
                <div>
                  <strong className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                    Direct Corporate Line
                  </strong>
                  <a
                    href={`tel:${companyInfo.contact.phone}`}
                    className="text-sm font-semibold text-slate-800 hover:text-blue-600 transition-colors"
                  >
                    {companyInfo.contact.phone}
                  </a>
                  <span className="block text-[11px] text-slate-500 mt-0.5">Mon – Sat, 9:30 AM – 6:30 PM IST</span>
                </div>
              </div>
            </div>

            <div className="pt-3 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20"
              >
                Schedule an In-Person Meeting
                <Icon name="arrow-right" size={15} />
              </Link>
              <Link
                href="/enquiry"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 transition-all shadow-xs"
              >
                Request Digital Proposal
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OfficeLocation;
