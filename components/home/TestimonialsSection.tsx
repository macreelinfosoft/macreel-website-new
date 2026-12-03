"use client";

import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { Icon } from "@/components/icons";
import { clientTestimonials } from "@/data/home";

export function TestimonialsSection() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleSelectClient = (idx: number) => {
    setActiveIndex(idx);
    swiperRef.current?.slideToLoop(idx);
  };

  return (
    <section className="w-full py-20 lg:py-24 bg-soft-glow border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-4 space-y-5 relative">
            <div className="inline-flex items-center gap-2  rounded-full text-xs font-bold  text-primary ">
              {/* <Icon name="star" size={13} className="text-amber-500" /> */}
              <span>Client Reviews</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              What Our Clients{" "}
              <span className="relative inline-block text-primary">
                Say
                <span className="absolute left-0 -bottom-1 w-full h-1 rounded-full bg-primary/40" />
              </span>{" "}
              About Us?
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Real feedback. Real partnerships. Here&apos;s what our valued clients have to say about working with{" "}
              <strong className="text-slate-900 font-semibold">
                Macreel Infosoft.
              </strong>
            </p>

            {/* Subtle Decorative Quote Mark */}
            <div
              aria-hidden="true"
              className="hidden lg:block text-8xl font-serif leading-none text-primary/15 select-none pt-2"
            >
              &ldquo;
            </div>
          </div>

          {/* Right Showcase Column: Portrait + Overlapping Testimonial Card + Bottom Pill Bar */}
          <div className="lg:col-span-8 relative">
            {/* Soft Primary Ambient Shape Behind Composition */}
            <div className="hidden sm:block absolute -top-6 right-12 w-72 h-72 rounded-full bg-primary/15 blur-2xl pointer-events-none" />

            {/* Subtle Tilted Macreel Logo Stamp (Top-Right) */}
            {/* <div className="hidden md:flex flex-col items-center justify-center absolute -top-8 right-2 z-0 bg-white border border-slate-200/80 shadow-md rounded-2xl px-4 py-3 rotate-6">
              <img
                src="/assets/macreel-new-logo.png"
                alt="Macreel Infosoft"
                className="w-10 h-auto"
              />
              <span className="text-[11px] font-extrabold text-slate-900 mt-1">
                Macreel Infosoft
              </span>
              <span className="text-[9px] text-slate-400 tracking-wide">
                Innovate · Build · Grow
              </span>
            </div> */}

            {/* Swiper Showcase */}
            <div className="relative z-10">
              <Swiper
                modules={[Navigation, Autoplay]}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                onSlideChange={(swiper) => {
                  setActiveIndex(swiper.realIndex);
                }}
                slidesPerView={1}
                loop
                speed={550}
                autoplay={{
                  delay: 5000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
              >
                {clientTestimonials.map((item) => (
                  <SwiperSlide key={item.id}>
                    <div className="py-4 px-1 flex flex-col md:flex-row items-center md:items-stretch">
                      {/* Client Portrait (Tilted Frame) */}
                      <div className="relative w-56 sm:w-64 shrink-0 md:-mr-8 z-10 mb-6 md:mb-0">
                        <div className="overflow-hidden rounded-2xl border-4 border-white shadow-xl bg-slate-100 aspect-[4/5] -rotate-2">
                          <img
                            src={item.avatar}
                            alt={item.clientName}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>

                        {/* Trusted Client Pill */}
                        <div className="absolute -bottom-3 -left-3 bg-white border border-slate-200 shadow-md rounded-xl px-3.5 py-2 flex items-center gap-2 -rotate-3">
                          <span className="w-6 h-6 rounded-full bg-primary-light text-primary flex items-center justify-center shrink-0">
                            <Icon name="shield" size={13} />
                          </span>
                          <span className="text-[11px] font-bold text-slate-800 leading-tight">
                            Our Trusted Client
                          </span>
                        </div>
                      </div>

                      {/* Overlapping Quote Card */}
                      <div className="relative flex-1  rounded-2xl shadow-lg border border-slate-200/80 p-7 sm:p-9 md:pl-14 flex flex-col justify-between">
                        {/* Circular Primary Quote Icon */}
                        <div className="w-11 h-11 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-serif font-bold shadow-md -mt-12 mb-4">
                          &ldquo;
                        </div>

                        <p className="text-sm sm:text-base text-slate-700 leading-relaxed italic">
                          &ldquo;{item.quote}&rdquo;
                        </p>

                        <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <span className="w-9 h-9 rounded-full bg-primary-light text-primary flex items-center justify-center shrink-0">
                              <Icon name="users" size={16} />
                            </span>
                            <div>
                              <div className="font-bold text-sm text-slate-900">
                                {item.clientName}
                              </div>
                              <div className="text-xs text-slate-500">
                                {item.designation}, {item.company}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-1 text-amber-400">
                            {[...Array(item.rating)].map((_, i) => (
                              <Icon key={i} name="star" size={15} />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* Bottom Pill Bar: Overlapping Avatars + Trusted Count + Prev/Next */}
            <div className="mt-6 flex justify-center lg:justify-end">
              <div className="bg-white border border-slate-200 rounded-full shadow-sm px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-4 sm:gap-6">

                <div className="flex items-center -space-x-2">
                  {clientTestimonials.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectClient(idx)}
                        aria-label={`View review by ${item.clientName}`}
                        className={`w-9 h-9 rounded-full overflow-hidden border-2 transition-all cursor-pointer ${isActive
                          ? "border-primary scale-110 z-10 shadow-sm"
                          : "border-white opacity-80 hover:opacity-100"
                          }`}
                      >
                        <img
                          src={item.avatar}
                          alt={item.clientName}
                          className="w-full h-full object-cover object-top"
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="hidden sm:block h-5 w-px bg-slate-200" />

                <p className="text-xs sm:text-sm text-slate-600 font-medium">
                  Trusted by{" "}
                  <strong className="text-primary font-bold">320+</strong>{" "}
                  Happy Clients
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => swiperRef.current?.slidePrev()}
                    aria-label="Previous testimonial"
                    className="w-8 h-8 rounded-full border border-slate-200 text-slate-600 hover:border-primary hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Icon name="arrow-right" size={13} className="rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() => swiperRef.current?.slideNext()}
                    aria-label="Next testimonial"
                    className="w-8 h-8 rounded-full border border-slate-200 text-slate-600 hover:border-primary hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Icon name="arrow-right" size={13} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
