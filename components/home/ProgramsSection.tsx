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
      const response = await fetch("/api/programs");
      const data = await response.json();
      setPrograms(data);
    }

    loadPrograms();
  }, []);

  return (
    <section 
      id="programs"
      className="bg-[#F7FAFC] py-20 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8 mb-14 lg:pl-6">
          <div>
            <p className="uppercase tracking-[3px] text-[#D4A017] text-sm font-semibold mb-4">
              Our Programs
            </p>
            <h2 className="font-serif text-[#082B5C] text-4xl lg:text-4xl font-bold leading-tight">
              Discover Programs That
              <span className="block text-[#D4A017] mt-1">
                Shape Your Future
              </span>
            </h2>
          </div>

          <Link
            href="/programs"
            className="bg-[#082B5C] hover:bg-[#061f45] transition text-white px-6 py-3 rounded-xl flex items-center gap-3 font-semibold"
          >
            View All Programs
            <ArrowRight
              size={18}
              className="text-[#D4A017]"
            />
          </Link>
        </div>

        {/* Cards */}
        <div className="flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl">
            {programs.map((program) => (
              <div
                key={program.id}
                className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    className="object-cover group-hover:scale-110 transition duration-500"
                  />
                  <span className="absolute top-5 left-5 bg-[#D4A017] text-white text-xs px-4 py-2 rounded-full font-semibold">
                    {program.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-7">
                  <h3 className="text-2xl font-bold text-[#082B5C] leading-8">
                    {program.title}
                  </h3>
                  <p className="mt-4 text-gray-600 leading-7">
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