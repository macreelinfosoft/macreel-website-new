"use client";

import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { Icon } from "@/components/icons";

interface TeamMember {
  name: string;
  role: string;
  image: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "Priyanka Maindolia",
    role: "DIRECTOR & OPERATIONS HEAD",
    image: "/assets/team/priyanka.png",
  },
  {
    name: "Aarav Verma",
    role: "LEAD .NET ARCHITECT",
    image: "/assets/team/team-1.jpg",
  },
  {
    name: "Rohan Malhotra",
    role: "SENIOR FULL-STACK ENGINEER",
    image: "/assets/team/team-2.jpg",
  },
  {
    name: "Neha Kapoor",
    role: "UI/UX & PRODUCT LEAD",
    image: "/assets/team/team-3.jpg",
  },
];

export function MeetOurTeam() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="py-20 bg-white text-foreground border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Left Heading + Arrows, Right Swiper Team Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-3 flex flex-col justify-between lg:min-h-[320px]">
            <div>
              <span className="inline-block py-1 rounded text-[10px] font-bold uppercase tracking-widest  text-primary ">
                Meet Our Team
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                Engineering &amp; product team
              </h2>
            </div>

            <div className="mt-8 lg:mt-0 flex items-center gap-3">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous team member"
                className="w-10 h-10 rounded-full border border-slate-200 text-slate-600 hover:border-primary hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
              >
                <Icon name="arrow-right" size={14} className="rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next team member"
                className="w-10 h-10 rounded-full border border-slate-200 text-slate-600 hover:border-primary hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
              >
                <Icon name="arrow-right" size={14} />
              </button>
            </div>
          </div>

          {/* Right 3-Column Swiper Slider */}
          <div className="lg:col-span-9 min-w-0">
            <Swiper
              modules={[Navigation, Autoplay]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              spaceBetween={24}
              slidesPerView={1}
              loop
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
            >
              {teamMembers.map((member) => (
                <SwiperSlide key={member.image}>
                  <div className="group">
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
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* Bottom Summary Strip */}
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
