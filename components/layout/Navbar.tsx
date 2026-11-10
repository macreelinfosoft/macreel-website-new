"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/icons";
import { servicesData } from "@/data/services";
import { technologiesData } from "@/data/technologies";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [technologiesOpen, setTechnologiesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
    setTechnologiesOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80"
        : "bg-white border-b border-slate-100"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-[50px]">
              <img src="/assets/macreel-new-logo.png" alt="" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl leading-none text-slate-900 tracking-tight">
                MACREEL
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600 mt-0.5">
                Infosoft
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1">
            <Link
              href="/"
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${pathname === "/"
                ? "text-blue-600 bg-blue-50/60"
                : "text-slate-700 hover:text-blue-600 hover:bg-slate-50"
                }`}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${pathname === "/about"
                ? "text-blue-600 bg-blue-50/60"
                : "text-slate-700 hover:text-blue-600 hover:bg-slate-50"
                }`}
            >
              About Us
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link
                href="/services"
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${pathname.startsWith("/services")
                  ? "text-blue-600 bg-blue-50/60"
                  : "text-slate-700 hover:text-blue-600 hover:bg-slate-50"
                  }`}
              >
                Services
                <Icon
                  name="chevron-down"
                  size={14}
                  className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""
                    }`}
                />
              </Link>

              {/* Mega Dropdown Panel */}
              {servicesOpen && (
                <div className="absolute top-full -left-10 w-[580px] bg-white rounded-2xl shadow-xl border border-slate-100 p-5 grid grid-cols-2 gap-3 transition-all animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="col-span-2 pb-2 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Our IT & Software Services
                    </span>
                    <Link
                      href="/services"
                      className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1"
                    >
                      View All Services
                      <Icon name="arrow-right" size={12} />
                    </Link>
                  </div>
                  {servicesData.slice(0, 8).map((srv) => (
                    <Link
                      key={srv.id}
                      href={`/services/${srv.slug}`}
                      className="p-2.5 rounded-xl hover:bg-slate-50 transition-all flex items-start gap-3 group/item border border-transparent hover:border-slate-100"
                    >
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover/item:bg-blue-600 group-hover/item:text-white transition-colors">
                        <Icon name={srv.iconName} size={16} />
                      </div>
                      <div>
                        <div className="font-semibold text-xs text-slate-900 group-hover/item:text-blue-600 transition-colors">
                          {srv.title}
                        </div>
                        <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                          {srv.shortDescription}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Technologies Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setTechnologiesOpen(true)}
              onMouseLeave={() => setTechnologiesOpen(false)}
            >
              <Link
                href="/technologies"
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${pathname.startsWith("/technologies")
                  ? "text-blue-600 bg-blue-50/60"
                  : "text-slate-700 hover:text-blue-600 hover:bg-slate-50"
                  }`}
              >
                Technologies
                <Icon
                  name="chevron-down"
                  size={14}
                  className={`transition-transform duration-200 ${technologiesOpen ? "rotate-180" : ""
                    }`}
                />
              </Link>

              {/* Technologies Dropdown Panel */}
              {technologiesOpen && (
                <div className="absolute top-full -left-28 w-[640px] bg-white rounded-2xl shadow-xl border border-slate-100 p-5 grid grid-cols-2 gap-3 transition-all animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="col-span-2 pb-2 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Technologies & Tech Stacks
                    </span>
                    <Link
                      href="/technologies"
                      className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1"
                    >
                      View All Technologies
                      <Icon name="arrow-right" size={12} />
                    </Link>
                  </div>
                  {technologiesData.map((tech) => (
                    <Link
                      key={tech.id}
                      href={`/technologies/${tech.slug}`}
                      className="p-2.5 rounded-xl hover:bg-slate-50 transition-all flex items-start gap-3 group/item border border-transparent hover:border-slate-100"
                    >
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 group-hover/item:bg-indigo-600 group-hover/item:text-white transition-colors">
                        <Icon name={tech.iconName} size={16} />
                      </div>
                      <div>
                        <div className="font-semibold text-xs text-slate-900 group-hover/item:text-indigo-600 transition-colors flex items-center gap-1.5">
                          {tech.name}
                        </div>
                        <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                          {tech.tagline}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/careers"
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${pathname === "/careers"
                ? "text-blue-600 bg-blue-50/60"
                : "text-slate-700 hover:text-blue-600 hover:bg-slate-50"
                }`}
            >
              Careers
            </Link>

            <Link
              href="/interview-schedule"
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${pathname === "/interview-schedule"
                ? "text-blue-600 bg-blue-50/60"
                : "text-slate-700 hover:text-blue-600 hover:bg-slate-50"
                }`}
            >
              Interview Scheduling
            </Link>

            <Link
              href="/contact"
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${pathname === "/contact"
                ? "text-blue-600 bg-blue-50/60"
                : "text-slate-700 hover:text-blue-600 hover:bg-slate-50"
                }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/enquiry"
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-xs hover:shadow transition-all"
            >
              <Icon name="arrow-right" size={14} />
              Enquiry
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="xl:hidden p-2 rounded-lg text-slate-700 hover:text-blue-600 hover:bg-slate-100"
              aria-label="Toggle navigation"
            >
              <Icon name={isOpen ? "close" : "menu"} size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2.5 shadow-xl max-h-[85vh] overflow-y-auto">
          <Link
            href="/"
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            About Us
          </Link>
          <div className="space-y-1">
            <Link
              href="/services"
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Services
            </Link>
            <div className="pl-4 space-y-1">
              {servicesData.slice(0, 6).map((s) => (
                <Link
                  key={s.id}
                  href={`/services/${s.slug}`}
                  className="block px-3 py-1 text-xs text-slate-600 hover:text-blue-600"
                >
                  {s.title}
                </Link>
              ))}
            </div>
          </div>
          <div className="space-y-1">
            <Link
              href="/technologies"
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Technologies
            </Link>
            <div className="pl-4 space-y-1">
              {technologiesData.slice(0, 6).map((t) => (
                <Link
                  key={t.id}
                  href={`/technologies/${t.slug}`}
                  className="block px-3 py-1 text-xs text-slate-600 hover:text-blue-600"
                >
                  {t.name}
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/careers"
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Careers
          </Link>
          <Link
            href="/interview-schedule"
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Interview Scheduling
          </Link>
          <Link
            href="/enquiry"
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Project Enquiry
          </Link>
          <Link
            href="/contact"
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Contact Us
          </Link>
          <div className="pt-2 grid grid-cols-2 gap-2">
            <Link
              href="/enquiry"
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700"
            >
              Enquiry
            </Link>
            <Link
              href="/interview-schedule"
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200"
            >
              Interview
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
