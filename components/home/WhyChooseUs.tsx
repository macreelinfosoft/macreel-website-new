import React from "react";
import { Icon } from "@/components/icons";

export function WhyChooseUs() {
  const points = [
    {
      num: "01",
      icon: "shield",
      title: "Customized Solutions",
      desc: "We tailor our services to meet your unique needs—whether website design, custom software development, or digital marketing aligned with your business goals.",
    },
    {
      num: "02",
      icon: "cpu",
      title: "Cutting-Edge Technology",
      desc: "Stay ahead of the competition with state-of-the-art tools and modern frameworks to ensure your digital presence and software are fast and efficient.",
    },
    {
      num: "03",
      icon: "star",
      title: "Quality Assurance",
      desc: "We prioritize quality in every project. Rigorous testing and quality checks guarantee that our solutions are reliable, secure, and performance-driven.",
    },
    {
      num: "04",
      icon: "users",
      title: "Cost-Effective Solutions",
      desc: "Get the best value for your investment with transparent communication, timely updates, and responsive support without compromising on quality.",
    },
  ];

  return (
    <section className="w-full py-20 bg-slate-50 text-foreground border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Clearly Visible Photography + Editorial Intro */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              The Macreel Advantage
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-slate-900">
              Engineered for Reliability, Performance &amp; Scale
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We unite deep software engineering craft with disciplined agile governance to deliver mission-critical digital systems that withstand real-world enterprise load.
            </p>

            <div className="overflow-hidden rounded-xl bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80"
                alt="Macreel Architecture Planning"
                className="w-full h-64 object-cover"
              />
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-600">
              <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                <Icon name="check" size={14} />
              </span>
              <span>
                <strong className="text-slate-900">Dedicated 24/7 Support</strong> — Transparent communication and responsive post-launch assistance
              </span>
            </div>
          </div>

          {/* Right Column: Clean Numbered 01-04 Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
            {points.map((pt) => (
              <div key={pt.num} className="border-t-2 border-slate-200 pt-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-sm font-bold text-primary">
                    {pt.num}
                  </span>
                  <Icon name={pt.icon} size={18} className="text-primary" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{pt.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {pt.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
