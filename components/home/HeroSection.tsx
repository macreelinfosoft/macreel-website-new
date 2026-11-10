import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { companyInfo } from "@/data/company";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 bg-gradient-to-b from-white via-slate-50 to-white">
      {/* Background visual accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-blue-100/40 via-indigo-100/30 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping" />
              Macreel Infosoft • IT Services & Software Solutions
            </div> */}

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

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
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
                We're Hiring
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

          {/* Interactive Hero Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl p-6 sm:p-8 bg-slate-900 text-white shadow-2xl border border-slate-800">
              <div className="flex items-center justify-between pb-6 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500" />
                  <span className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-xs font-mono text-slate-400">macreel-stack.config.ts</span>
              </div>

              <div className="py-6 space-y-4 font-mono text-xs text-slate-300">
                <div>
                  <span className="text-indigo-400">const</span>{" "}
                  <span className="text-blue-300">macreelTechnologies</span> = &#123;
                </div>
                <div className="pl-4 space-y-1.5">
                  <p>
                    <span className="text-slate-400">enterprise:</span>{" "}
                    <span className="text-emerald-400">["ASP.NET", ".NET Core", "C#"]</span>,
                  </p>
                  <p>
                    <span className="text-slate-400">fullStack:</span>{" "}
                    <span className="text-emerald-400">["MERN Stack", "MEAN Stack"]</span>,
                  </p>
                  <p>
                    <span className="text-slate-400">frontend:</span>{" "}
                    <span className="text-emerald-400">["React.js", "Angular", "HTML/CSS/JS/jQuery"]</span>,
                  </p>
                  <p>
                    <span className="text-slate-400">mobile:</span>{" "}
                    <span className="text-emerald-400">["Android & iOS", "React Native", "Ionic"]</span>,
                  </p>
                  <p>
                    <span className="text-slate-400">database:</span>{" "}
                    <span className="text-emerald-400">["MongoDB", "MSSQL", "PostgreSQL"]</span>,
                  </p>
                  <p>
                    <span className="text-slate-400">backendRuntime:</span>{" "}
                    <span className="text-emerald-400">["Node.js", "Express.js"]</span>,
                  </p>
                </div>
                <div>&#125;;</div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-slate-300">Production Ready Architectures</span>
                </div>
                <Link
                  href="/enquiry"
                  className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1"
                >
                  Start Project
                  <Icon name="arrow-right" size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
