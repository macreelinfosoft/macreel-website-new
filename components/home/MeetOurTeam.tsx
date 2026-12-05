import React from "react";

interface TeamMember {
  name: string;
  role: string;
  image: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "NR Tyagi",
    role: "Chairman",
    image: "/assets/team/team-1.jpg",
  },
  {
    name: "Manish Tyagi",
    role: "Director",
    image: "/assets/team/manish.png",
  },
  {
    name: "Priyanka Maindolia",
    role: "Director",
    image: "/assets/team/priyankas.jpeg",
  },
  {
    name: "Himanshu Gupta",
    role: "HR Head",
    image: "/assets/team/team-3.jpg",
  },
];

export function MeetOurTeam() {
  return (
    <section className="py-20 bg-white text-foreground border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Meet Our Advisers
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-500 leading-relaxed">
            Our team comprises talented individuals who bring their expertise and creativity
            to every project. From experienced developers and designers to strategic marketers
            and project managers, each member of our team is dedicated to achieving excellence
            and exceeding your expectations.
          </p>
        </div>

        {/* 4-Column Advisers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow overflow-hidden"
            >
              <div className="overflow-hidden rounded-b-2xl bg-slate-100 aspect-[4/4.3]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="py-4 px-3 text-center">
                <h3 className="text-base font-bold text-slate-900">
                  {member.name}
                </h3>
                <p className="mt-0.5 text-sm text-slate-500">
                  ({member.role})
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MeetOurTeam;
