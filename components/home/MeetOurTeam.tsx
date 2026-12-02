"use client";

import React, { useState } from "react";
import { Icon } from "@/components/icons";

interface TeamMember {
  name: string;
  role: string;
  image: string;
}

const teamMembers: TeamMember[] = [

  {
    name: "NR Tyagi",
    role: "(Chairman)",
    image: "/assets/team/team-1.jpg",
  },
  {
    name: "Manish Tyagi",
    role: "(Director)",
    image: "/assets/team/team-2.jpg",
  },
  {
    name: "Priyanka Maindolia",
    role: "(Director)",
    image: "/assets/team/priyankas.jpeg",
  },
  {
    name: "Himanhsu Gupta",
    role: "(HR Head)",
    image: "/assets/team/team-3.jpg",
  },
];

export function MeetOurTeam() {
  const [startIndex, setStartIndex] = useState(0);

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + teamMembers.length) % teamMembers.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % teamMembers.length);
  };

  const visibleMembers = [0, 1, 2].map(
    (offset) => teamMembers[(startIndex + offset) % teamMembers.length]
  );

  return (
    <section className="py-20 bg-white text-foreground border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Left Heading + Arrows, Right 3 Team Portraits */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-3 flex flex-col justify-between lg:min-h-[320px]">
            <div>
              <span className="inline-block px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest bg-primary-light text-primary border border-primary-border">
                Meet Our Team
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                Engineering &amp; product team
              </h2>
            </div>

            <div className="mt-8 lg:mt-0 flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous team member"
                className="w-10 h-10 rounded-full border border-slate-200 text-slate-600 hover:border-primary hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
              >
                <Icon name="arrow-right" size={14} className="rotate-180" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next team member"
                className="w-10 h-10 rounded-full border border-slate-200 text-slate-600 hover:border-primary hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
              >
                <Icon name="arrow-right" size={14} />
              </button>
            </div>
          </div>

          {/* Right 3-Column Team Portraits */}
          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {visibleMembers.map((member) => (
              <div key={member.image} className="group">
                <div className="overflow-hidden rounded-lg bg-slate-100 aspect-square">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">
                  {member.name}
                </h3>
                <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Summary Strip (Matches Reference) */}
        <div className="mt-14 bg-white border border-slate-200 rounded-lg shadow-xs px-6 sm:px-10 py-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="text-sm font-bold text-slate-900 leading-snug">
            Engineering software tailored for enterprise success
          </div>

          <div className="flex items-center gap-4 md:border-l md:border-slate-200 md:pl-8">
            <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-mono">
              98%
            </span>
            <span className="text-xs text-slate-500 leading-relaxed">
              Client retention &amp; on-time milestone delivery
            </span>
          </div>

          <div className="flex items-center gap-4 md:border-l md:border-slate-200 md:pl-8">
            <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-mono">
              4.9
            </span>
            <div>
              <div className="flex items-center gap-0.5 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Icon key={i} name="star" size={14} />
                ))}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                Top rated software company
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MeetOurTeam;
