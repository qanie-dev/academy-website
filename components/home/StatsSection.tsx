"use client";

import {
  GraduationCap,
  Users,
  BookOpen,
  Award,
} from "lucide-react";

const stats = [
  {
    icon: GraduationCap,
    number: "10+",
    title: "Years of Excellence",
  },
  {
    icon: Users,
    number: "1200+",
    title: "Students",
  },
  {
    icon: BookOpen,
    number: "25+",
    title: "Expert Teachers",
  },
  {
    icon: Award,
    number: "50+",
    title: "Awards Won",
  },
];

export default function StatsSection() {
  return (
    <section className="relative -mt-3 z-20">

      {/* Curved Top */}

      <svg
        className="absolute -top-24 left-0 w-full"
        viewBox="0 0 1440 170"
        preserveAspectRatio="none"
      >
        <path
          fill="#082B5C"
          d="
          M0,120
          C250,20
          520,170
          760,100
          C980,40
          1180,0
          1440,90
          L1440,170
          L0,170
          Z
          "
        />
      </svg>

      <div className="bg-[#082B5C] pt-10 pb-15">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:bg-white/10 transition duration-300"
                >

                  <div className="w-16 h-16 rounded-2xl bg-[#D4A017] flex items-center justify-center mb-6">

                    <Icon
                      className="text-[#082B5C]"
                      size={32}
                    />

                  </div>

                  <h2 className="text-5xl font-bold text-white">

                    {item.number}

                  </h2>

                  <p className="mt-3 text-gray-300 text-lg">

                    {item.title}

                  </p>

                </div>
              );
            })}

            {/* Bottom Wave */}

<svg
  className="absolute -bottom-24 left-0 w-full rotate-180"
  viewBox="0 0 1440 170"
  preserveAspectRatio="none"
>
  <path
    fill="#082B5C"
    d="
      M0,120
      C250,20
      520,170
      760,100
      C980,40
      1180,0
      1440,90
      L1440,170
      L0,170
      Z
    "
  />
</svg>

          </div>

        </div>

      </div>
    </section>
  );
}