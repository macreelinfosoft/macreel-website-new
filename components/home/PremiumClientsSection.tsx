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
    <section className="py-20 bg-soft-grid border-y border-primary-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Our Premium Clients
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Trusted by Leading Institutions &amp; Enterprises
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Government departments, educational institutions, healthcare centers, and global businesses powered by our custom software solutions.
          </p>
        </div>

        {/* Swiper Client Logo Carousel */}
        <Swiper
          modules={[Autoplay]}
          spaceBetween={16}
          slidesPerView={2}
          loop
          speed={2500}
          autoplay={{
            delay: 1500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 6 },
          }}
        >
          {premiumClients.map((client) => (
            <SwiperSlide key={client.name}>
              <div
                className="bg-white border border-slate-200 rounded-lg p-5 h-28 flex items-center justify-center group hover:border-primary-border hover:bg-primary-light/20 transition-colors"
                title={client.name}
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className="h-12 sm:h-14 w-auto max-w-[130px] object-contain opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default PremiumClientsSection;
