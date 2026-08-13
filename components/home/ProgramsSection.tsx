
"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

interface Program {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  order: number;
}

export default function ProgramsSection() {
  const [programs, setPrograms] = useState<Program[]>([]);

  useEffect(() => {
    async function loadPrograms() {
      try {
        const response = await fetch("/api/programs");
        const data = await response.json();
        setPrograms(data);
      } catch (error) {
        console.error("Failed to load programs:", error);
      }
    }

    loadPrograms();
  }, []);

  return (
    <section
      id="programs"
      className="bg-[#F7FAFC] py-16 sm:py-20 lg:py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-7 sm:gap-8 mb-10 sm:mb-14 lg:pl-6">

          <div className="w-full">

            {/* Small Heading */}
            <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[#D4A017] text-xs sm:text-sm font-semibold mb-3 sm:mb-4">
              Our Programs
            </p>

            {/* Main Heading */}
            <h2 className="font-serif text-[#082B5C] text-3xl sm:text-4xl font-bold leading-tight max-w-2xl">
              Discover Programs That

              <span className="block text-[#D4A017] mt-1">
                Shape Your Future
              </span>
            </h2>

          </div>

          {/* View All Button */}
          <Link
            href="/programs"
            className="
              bg-[#082B5C]
              hover:bg-[#061f45]
              transition
              text-white
              px-5 sm:px-6
              py-3
              rounded-xl
              flex
              items-center
              justify-center
              gap-3
              font-semibold
              w-full sm:w-auto
              shrink-0
            "
          >
            View All Programs

            <ArrowRight
              size={18}
              className="text-[#D4A017] shrink-0"
            />
          </Link>

        </div>

        {/* Cards */}
        <div className="flex justify-center">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 w-full max-w-6xl">

            {programs.map((program) => (

              <div
                key={program.id}
                className="
                  group
                  bg-white
                  rounded-2xl sm:rounded-3xl
                  overflow-hidden
                  shadow-md
                  hover:shadow-2xl
                  transition-all
                  duration-300
                  lg:hover:-translate-y-2
                "
              >

                {/* Image */}
                <div className="relative h-48 sm:h-52 overflow-hidden">

                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="
                      object-cover
                      group-hover:scale-110
                      transition
                      duration-500
                    "
                  />

                  {/* Category */}
                  <span className="absolute top-4 left-4 sm:top-5 sm:left-5 bg-[#D4A017] text-white text-xs px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-semibold">
                    {program.category}
                  </span>

                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 lg:p-7">

                  <h3 className="text-xl sm:text-2xl font-bold text-[#082B5C] leading-7 sm:leading-8">
                    {program.title}
                  </h3>

                  <p className="mt-3 sm:mt-4 text-gray-600 text-sm sm:text-base leading-6 sm:leading-7">
                    {program.description}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
}
