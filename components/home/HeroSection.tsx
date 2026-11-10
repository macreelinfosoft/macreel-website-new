import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 lg:pt-16 lg:pb-24 bg-gradient-to-b from-white via-slate-50 to-white">
      {/* Background visual accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-blue-100/40 via-indigo-100/30 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping" />
              Macreel Infosoft • IT Services & Software Solutions
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]">
              Architecting Scalable{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500">
                Software, Web & Mobile
              </span>{" "}
              Solutions.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Macreel Infosoft is a premier technology partner specializing in custom enterprise software (.NET & C#), modern full-stack web platforms (MERN & MEAN), native & cross-platform mobile apps (Android, iOS, React Native, Ionic), and cloud engineering.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Link
                href="/enquiry"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Project Enquiry & Quote
                <Icon name="arrow-right" size={18} />
              </Link>
              <Link
                href="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 transition-all shadow-xs"
              >
                Explore Services
              </Link>
              <Link
                href="/careers"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-all shadow-xs"
              >
                We&apos;re Hiring
              </Link>
            </div>

            {/* Quick Metrics Badges */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-200/80 max-w-lg mx-auto lg:mx-0">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-slate-900">12+</div>
                <div className="text-xs text-slate-500 font-medium">Years in IT</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-blue-600">650+</div>
                <div className="text-xs text-slate-500 font-medium">Delivered Projects</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-slate-900">98%</div>
                <div className="text-xs text-slate-500 font-medium">Client Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Visual Showcase Composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-2xl bg-slate-900 group">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80"
                alt="Macreel Digital Engineering Platform"
                className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

              {/* Floating Badge Top Left */}
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-white/95 backdrop-blur-md text-slate-900 shadow-md">
                  <Icon name="shield" size={14} className="text-blue-600" />
                  ISO 27001 Certified
                </span>
              </div>

              {/* Floating Badge Top Right */}
              <div className="absolute top-4 right-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-900/90 backdrop-blur-md text-emerald-400 border border-slate-700">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Active Sprints
                </span>
              </div>

              {/* Floating Glassmorphism Info Overlay at Bottom */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-slate-700/80 text-white">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-blue-600/30 text-blue-400 flex items-center justify-center">
                      <Icon name="cpu" size={14} />
                    </div>
                    <div>
                      <div className="text-xs font-bold">Enterprise Tech Solutions</div>
                      <div className="text-[10px] text-slate-400">High Reliability & Scalability</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-blue-400">99.98% SLA</span>
                </div>
                <div className="pt-2.5 flex flex-wrap gap-1.5">
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300">ASP.NET / C#</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300">React & Next.js</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300">Mobile Apps</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300">Cloud DevOps</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
