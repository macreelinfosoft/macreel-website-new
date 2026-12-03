"use client";

import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { companyInfo } from "@/data/company";
import {
  footerLegalLinks,
  footerServices,
  footerTechnologies,
  quickLinks,
} from "@/data/navigation";

export function Footer() {
  return (
    <footer className="bg-dark-base text-slate-400 pt-16 pb-12 border-t border-slate-900 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Company Bio */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-[42px] shrink-0">
                <img
                  src="/assets/macreel-new-logo.png"
                  alt="Macreel Infosoft"
                  className="w-full h-auto brightness-110"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl leading-none text-white tracking-tight">
                  MACREEL
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-primary-soft mt-0.5">
                  Infosoft
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed pr-6">
              {companyInfo.shortAbout}
            </p>
            <div className="pt-2 space-y-2 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <Icon name="map-pin" size={16} className="text-primary-soft shrink-0 mt-0.5" />
                <span>
                  {companyInfo.contact.address.street},{" "}
                  {companyInfo.contact.address.city},{" "}
                  {companyInfo.contact.address.state} -{" "}
                  {companyInfo.contact.address.postalCode},{" "}
                  {companyInfo.contact.address.country}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Icon name="phone" size={16} className="text-primary-soft shrink-0" />
                <a
                  href={`tel:${companyInfo.contact.phone}`}
                  className="hover:text-white transition-colors"
                >
                  {companyInfo.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Icon name="mail" size={16} className="text-primary-soft shrink-0" />
                <a
                  href={`mailto:${companyInfo.contact.email}`}
                  className="hover:text-white transition-colors"
                >
                  {companyInfo.contact.email}
                </a>
              </div>
            </div>
          </div>

          {/* Our Services Links */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-4">
              Our Services
            </h3>
            <ul className="space-y-2 text-xs">
              {footerServices.map((item) => (
                <li key={`${item.href}-${item.title}`}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors inline-block"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies Links */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-4">
              Technologies
            </h3>
            <ul className="space-y-2 text-xs">
              {footerTechnologies.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors inline-block"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Legal */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs mb-6">
              {quickLinks.map((item) => (
                <li key={`${item.href}-${item.title}`}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors inline-block"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-4">
              Privacy Policy &amp; Terms
            </h3>
            <ul className="space-y-2 text-xs mb-6">
              {footerLegalLinks.map((item) => (
                <li key={`${item.href}-${item.title}`}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors inline-block"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="p-4 rounded-xl bg-dark-bg border border-slate-800 space-y-2">
              <span className="block text-xs font-semibold text-white">
                Client Project Enquiry
              </span>
              <p className="text-[11px] text-slate-400">
                Get a customized technical estimate & architecture plan.
              </p>
              <Link
                href="/enquiry"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-soft hover:text-primary-muted transition-colors pt-1"
              >
                Submit Project Enquiry
                <Icon name="arrow-right" size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 {companyInfo.fullName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <Link href="/about" className="hover:text-slate-400 transition-colors">
              About Us
            </Link>
            <Link href="/services" className="hover:text-slate-400 transition-colors">
              Services
            </Link>
            <Link href="/technologies" className="hover:text-slate-400 transition-colors">
              Technologies
            </Link>
            <Link href="/careers" className="hover:text-slate-400 transition-colors">
              Careers
            </Link>
            <Link href="/interview-schedule" className="hover:text-slate-400 transition-colors">
              Interview Scheduling
            </Link>
            <Link href="/enquiry" className="hover:text-slate-400 transition-colors">
              Enquiry
            </Link>
            <Link href="/contact" className="hover:text-slate-400 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
