import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { companyInfo } from "@/data/company";

export function OfficeLocation() {
  return (
    <section className="w-full py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl bg-slate-200">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80"
                alt="Macreel Corporate Headquarters - Electronic City, Noida"
                className="w-full h-80 sm:h-96 object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Infrastructure &amp; Operations
            </p>

            <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Our Engineering Hub in Noida Sector 63
            </h3>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Macreel Infosoft operates from our dedicated software engineering hub located in Noida Electronic City. Equipped with redundant fiber connectivity, isolated staging sandboxes, and collaborative architectural rooms, our facility powers our 50+ engineers, product managers, and UI/UX designers.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
              <div className="border-l-2 border-blue-600 pl-4">
                <strong className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                  Registered Address
                </strong>
                <span className="text-sm font-semibold text-slate-800 leading-snug mt-1 block">
                  {companyInfo.contact.address.street}, {companyInfo.contact.address.city}, {companyInfo.contact.address.state}
                </span>
              </div>

              <div className="border-l-2 border-slate-300 pl-4">
                <strong className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                  Direct Corporate Line
                </strong>
                <a
                  href={`tel:${companyInfo.contact.phone}`}
                  className="text-sm font-semibold text-slate-800 hover:text-blue-600 transition-colors mt-1 block"
                >
                  {companyInfo.contact.phone}
                </a>
                <span className="block text-xs text-slate-500 mt-0.5">
                  Mon – Sat, 9:30 AM – 6:30 PM IST
                </span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-xs sm:text-sm text-white bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                Schedule an In-Person Meeting
                <Icon name="arrow-right" size={15} />
              </Link>
              <Link
                href="/enquiry"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors"
              >
                Request Digital Proposal
                <Icon name="arrow-right" size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OfficeLocation;
