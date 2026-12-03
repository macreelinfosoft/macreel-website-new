"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const premiumClients = [
  { name: "Government of India", logo: "/assets/cleint/gov-of-india-logo.webp" },
  { name: "Government of Uttar Pradesh", logo: "/assets/cleint/up-logo.webp" },
  { name: "SCERT Uttar Pradesh", logo: "/assets/cleint/scert-up-logo.webp" },
  { name: "Wood Group", logo: "/assets/cleint/wood-group.webp" },
  { name: "Cambridge School", logo: "/assets/cleint/cambridge-logo.webp" },
  { name: "Delhi City School", logo: "/assets/cleint/dcs-logo.webp" },
  { name: "Greenfield", logo: "/assets/cleint/greenfield.png" },
  { name: "EduAffair", logo: "/assets/cleint/eduaffair.png" },
  { name: "The Divine Dental Centre", logo: "/assets/cleint/divine.webp" },
  { name: "Gran Lighting", logo: "/assets/cleint/grain-lighting.png" },
  { name: "Serva Associates", logo: "/assets/cleint/serva.jpeg" },
  { name: "Stainlay India", logo: "/assets/cleint/stainlay-india.png" },
  { name: "KHD", logo: "/assets/cleint/khd.webp" },
  { name: "Matline House", logo: "/assets/cleint/matlinehouse.jpeg" },
  { name: "Turning Brain", logo: "/assets/cleint/training-brain.png" },
  { name: "MyJyotishG", logo: "/assets/cleint/myjyotishg.jpeg" },
];

export function PremiumClientsSection() {
  return (
    <section className="py-10 sm:py-12 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-primary mb-8">
          Trusted by 320+ Leading Organizations
        </p>

        {/* Clean Cardless Logo Marquee with Soft Edge Fades */}
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 bg-gradient-to-l from-white to-transparent z-10" />

          <Swiper
            modules={[Autoplay]}
            spaceBetween={32}
            slidesPerView={2}
            loop
            speed={3500}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              640: { slidesPerView: 3 },
              768: { slidesPerView: 5 },
              1024: { slidesPerView: 6 },
            }}
            className="[&_.swiper-wrapper]:!ease-linear"
          >
            {premiumClients.map((client) => (
              <SwiperSlide key={client.name}>
                <div
                  className="h-16 flex items-center justify-center group"
                  title={client.name}
                >
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="h-11 sm:h-12 w-auto max-w-[160px] object-contain grayscale-[35%] opacity-95 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

export default PremiumClientsSection;
