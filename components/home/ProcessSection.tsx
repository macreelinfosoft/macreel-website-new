import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ourProcessSteps } from "@/data/home";

export function ProcessSection() {
  return (
    <section className="w-full py-24 bg-white border-b border-slate-200/80">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <img className="block md:hidden w-full" src="/assets/phase-mob.jpg" alt="" />
        <img className="hidden md:block w-full" src="/assets/phase.jpg" alt="" />
      </div>
    </section>
  );
}

export default ProcessSection;
