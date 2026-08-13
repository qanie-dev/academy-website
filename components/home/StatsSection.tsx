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
    <section className="relative z-20 -mt-2">

      {/* Top Wave */}
      <div className="absolute -top-16 sm:-top-20 lg:-top-24 left-0 w-full h-20 sm:h-24 lg:h-28 overflow-hidden pointer-events-none">
        <svg
          className="absolute bottom-0 left-0 w-full h-full"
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

      {/* Stats Background */}
      <div className="bg-[#082B5C] pt-8 sm:pt-10 pb-12 sm:pb-16 lg:pb-20">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">

            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="
                    group
                    bg-white/5
                    backdrop-blur-sm
                    rounded-2xl sm:rounded-3xl
                    p-5 sm:p-6 lg:p-8
                    border border-white/10
                    hover:bg-white/10
                    transition
                    duration-300
                  "
                >

                  {/* Icon */}
                  <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl sm:rounded-2xl bg-[#D4A017] flex items-center justify-center mb-4 sm:mb-5 lg:mb-6">
                    <Icon
                      className="text-[#082B5C]"
                      size={26}
                    />
                  </div>

                  {/* Number */}
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                    {item.number}
                  </h2>

                  {/* Title */}
                  <p className="mt-2 sm:mt-3 text-gray-300 text-sm sm:text-base lg:text-lg leading-6">
                    {item.title}
                  </p>

                </div>
              );
            })}

          </div>

        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute -bottom-16 sm:-bottom-20 lg:-bottom-24 left-0 w-full h-20 sm:h-24 lg:h-28 overflow-hidden pointer-events-none">
        <svg
          className="absolute top-0 left-0 w-full h-full rotate-180"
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

    </section>
  );
}