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
    <footer className="relative bg-dark-base text-slate-400 pt-16 pb-10 border-t border-slate-800/80 mt-auto overflow-hidden">
      {/* Subtle Top Primary Accent Line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-800/80">
          {/* Company Bio & Contact */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="w-[44px] shrink-0">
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
                  Infosoft Pvt. Ltd.
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {companyInfo.shortAbout}
            </p>

            {/* Contact Details */}
            <div className="space-y-3 pt-1 text-xs text-slate-300">
              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-primary-soft shrink-0 mt-0.5">
                  <Icon name="map-pin" size={14} />
                </span>
                <span className="leading-relaxed text-slate-400">
                  {companyInfo.contact.address.street},{" "}
                  {companyInfo.contact.address.city},{" "}
                  {companyInfo.contact.address.state} -{" "}
                  {companyInfo.contact.address.postalCode}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-primary-soft shrink-0">
                  <Icon name="phone" size={14} />
                </span>
                <a
                  href={`tel:${companyInfo.contact.phone}`}
                  className="hover:text-white transition-colors"
                >
                  {companyInfo.contact.phone}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-primary-soft shrink-0">
                  <Icon name="mail" size={14} />
                </span>
                <a
                  href={`mailto:${companyInfo.contact.email}`}
                  className="hover:text-white transition-colors"
                >
                  {companyInfo.contact.email}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-primary-soft shrink-0">
                  <Icon name="globe" size={14} />
                </span>
                <a
                  href={companyInfo.contact.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {companyInfo.contact.website}
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={companyInfo.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook"
                aria-label="Macreel Infosoft on Facebook"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-primary/60 hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a
                href={companyInfo.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                aria-label="Macreel Infosoft on Instagram"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-primary/60 hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
              </a>
              <a
                href={companyInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                title="Linkedin"
                aria-label="Macreel Infosoft on LinkedIn"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-primary/60 hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href={companyInfo.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                title="Youtube"
                aria-label="Macreel Infosoft on YouTube"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-primary/60 hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href={companyInfo.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                title="X.com"
                aria-label="Macreel Infosoft on X.com"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-primary/60 hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href={companyInfo.socials.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                title="Pinterest"
                aria-label="Macreel Infosoft on Pinterest"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-primary/60 hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M9.04 21.54c.96.29 1.93.46 2.96.46a10 10 0 0 0 10-10A10 10 0 0 0 12 2 10 10 0 0 0 2 12c0 4.25 2.67 7.9 6.44 9.34-.09-.78-.18-2.07 0-2.96l1.15-4.94s-.29-.58-.29-1.5c0-1.38.86-2.41 1.84-2.41.86 0 1.26.63 1.26 1.44 0 .86-.57 2.09-.86 3.27-.17.98.52 1.84 1.52 1.84 1.78 0 3.16-1.9 3.16-4.58 0-2.4-1.72-4.04-4.19-4.04-2.82 0-4.48 2.1-4.48 4.31 0 .86.28 1.73.74 2.3.09.06.09.14.06.29l-.29 1.09c0 .17-.11.23-.28.11-1.28-.56-2.02-2.38-2.02-3.85 0-3.16 2.24-6.03 6.56-6.03 3.44 0 6.12 2.47 6.12 5.75 0 3.44-2.13 6.2-5.18 6.2-.97 0-1.92-.52-2.26-1.13l-.67 2.37c-.23.86-.86 2.01-1.29 2.7z" />
                </svg>
              </a>
              <a
                href={companyInfo.socials.blogger}
                target="_blank"
                rel="noopener noreferrer"
                title="Blogger"
                aria-label="Macreel Infosoft on Blogger"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-primary/60 hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M21.976 24H2.026C.9 24 0 23.1 0 21.976V2.026C0 .9.9 0 2.025 0H22.05C23.1.075 24 .975 24 2.025v19.95C24 23.1 23.1 24 21.976 24zM19.5 11.1c0-.45-.375-.825-.825-.825h-1.2c-.45 0-.825-.375-.825-.825V8.4c0-2.175-1.725-3.9-3.9-3.9H8.4c-2.175 0-3.9 1.725-3.9 3.9v7.2c0 2.175 1.725 3.9 3.9 3.9h7.2c2.175 0 3.9-1.725 3.9-3.9v-4.5zM8.55 7.95h3.6c.45 0 .825.375.825.825s-.375.825-.825.825h-3.6c-.45 0-.825-.375-.825-.825s.375-.825.825-.825zm6.9 7.5h-6.9c-.45 0-.825-.375-.825-.825s.375-.825.825-.825h6.9c.45 0 .825.375.825.825s-.375.825-.825.825z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Our Services Links */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold text-xs tracking-wider uppercase">
              Our Services
            </h3>
            <div className="w-6 h-0.5 bg-primary mt-2 mb-5 rounded-full" />
            <ul className="space-y-2.5 text-xs">
              {footerServices.map((item) => (
                <li key={`${item.href}-${item.title}`}>
                  <Link
                    href={item.href}
                    className="hover:text-white hover:translate-x-0.5 transition-all inline-flex items-center gap-1.5"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary/70" />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies Links */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold text-xs tracking-wider uppercase">
              Technologies
            </h3>
            <div className="w-6 h-0.5 bg-primary mt-2 mb-5 rounded-full" />
            <ul className="space-y-2.5 text-xs">
              {footerTechnologies.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white hover:translate-x-0.5 transition-all inline-flex items-center gap-1.5"
                  >
                    <span className="w-1 h-1 rounded-full bg-slate-600" />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links, Legal & Enquiry */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-white font-bold text-xs tracking-wider uppercase">
                Quick Links
              </h3>
              <div className="w-6 h-0.5 bg-primary mt-2 mb-4 rounded-full" />
              <ul className="space-y-2.5 text-xs">
                {quickLinks.map((item) => (
                  <li key={`${item.href}-${item.title}`}>
                    <Link
                      href={item.href}
                      className="hover:text-white hover:translate-x-0.5 transition-all inline-flex items-center gap-1.5"
                    >
                      <span className="w-1 h-1 rounded-full bg-primary/70" />
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold text-xs tracking-wider uppercase">
                Privacy Policy &amp; Terms
              </h3>
              <div className="w-6 h-0.5 bg-primary mt-2 mb-4 rounded-full" />
              <ul className="space-y-2.5 text-xs">
                {footerLegalLinks.map((item) => (
                  <li key={`${item.href}-${item.title}`}>
                    <Link
                      href={item.href}
                      className="hover:text-white hover:translate-x-0.5 transition-all inline-flex items-center gap-1.5"
                    >
                      <span className="w-1 h-1 rounded-full bg-slate-600" />
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-primary/40 transition-colors space-y-2">
              <span className="block text-xs font-bold text-white">
                Client Project Enquiry
              </span>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Get a customized technical estimate &amp; architecture plan.
              </p>
              <Link
                href="/enquiry"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-soft hover:text-white transition-colors pt-1"
              >
                Submit Project Enquiry
                <Icon name="arrow-right" size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 {companyInfo.fullName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link href="/about" className="hover:text-slate-300 transition-colors">
              About Us
            </Link>
            <Link href="/services" className="hover:text-slate-300 transition-colors">
              Services
            </Link>
            <Link href="/technologies" className="hover:text-slate-300 transition-colors">
              Technologies
            </Link>
            <Link href="/careers" className="hover:text-slate-300 transition-colors">
              Careers
            </Link>
            <Link href="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-slate-300 transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
