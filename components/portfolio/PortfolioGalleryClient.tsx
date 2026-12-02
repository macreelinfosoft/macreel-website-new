"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import {
  portfolioProjects,
  PortfolioCategory,
  PortfolioProject,
} from "@/data/portfolio";

const categories: ("All" | PortfolioCategory)[] = [
  "All",
  "Education",
  "Travel & Mobility",
  "Healthcare",
  "Corporate & Retail",
];

export function PortfolioGalleryClient() {
  const [activeCategory, setActiveCategory] = useState<"All" | PortfolioCategory>(
    "All"
  );
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === activeCategory);

  return (
    <div className="mt-8">
      {/* Clean Horizontal Category Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 mb-10">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "bg-primary text-white"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <span className="text-xs font-semibold text-slate-500">
          Showing {filteredProjects.length}{" "}
          {filteredProjects.length === 1 ? "Project" : "Projects"}
        </span>
      </div>

      {/* Clean Editorial Portfolio Showcase Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {filteredProjects.map((project, idx) => (
          <article
            key={project.id}
            data-aos="fade-up"
            data-aos-delay={(idx % 3) * 100}
            className="flex flex-col justify-between group"
          >
            <div>
              {/* Crisp Image Frame with Vertical Scroll on Hover for Tall Screenshots */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="block w-full text-left overflow-hidden rounded-xl border border-slate-200 bg-slate-100 h-64 relative cursor-pointer"
                aria-label={`Preview ${project.title}`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top group-hover:object-bottom transition-[object-position] duration-[3500ms] ease-linear"
                />
                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-dark-base/80 text-white text-[11px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  View Preview
                </span>
              </button>

              <div className="mt-4 flex items-center justify-between gap-2 text-xs">
                <span className="font-bold uppercase tracking-wider text-primary">
                  {project.category}
                </span>
                <span className="text-slate-400 font-medium truncate">
                  {project.client}
                </span>
              </div>

              <h2 className="mt-1.5 text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="text-left cursor-pointer"
                >
                  {project.title}
                </button>
              </h2>

              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {project.summary}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary-hover cursor-pointer"
              >
                Inspect Project
                <Icon name="arrow-right" size={14} />
              </button>
              <Link
                href={`/enquiry?service=${encodeURIComponent(project.title)}`}
                className="text-xs font-semibold text-slate-500 hover:text-slate-900"
              >
                Build Similar
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal for Project Preview */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-dark-base/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 sticky top-0 bg-white z-10">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  {selectedProject.category} • {selectedProject.client}
                </p>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                aria-label="Close preview"
              >
                <Icon name="close" size={20} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="overflow-y-auto max-h-[60vh] rounded-lg border border-slate-200 bg-slate-100">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-auto block"
                />
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="pt-4 border-t border-slate-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                  Key Deliverables
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700">
                  {selectedProject.deliverables.map((del) => (
                    <li key={del} className="flex items-start gap-2">
                      <Icon
                        name="check"
                        size={15}
                        className="text-primary shrink-0 mt-0.5"
                      />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 cursor-pointer"
                >
                  Close
                </button>
                <Link
                  href={`/enquiry?service=${encodeURIComponent(selectedProject.title)}`}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg text-xs font-bold text-white bg-primary hover:bg-primary-hover"
                >
                  Request Similar Solution
                  <Icon name="arrow-right" size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
