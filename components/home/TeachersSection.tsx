
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { ArrowRight } from "lucide-react";

interface Teacher {
  id: number;
  name: string;
  subject: string;
  description: string;
  image: string;
  order: number;
}

export default function TeachersSection() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);

  useEffect(() => {
    async function loadTeachers() {
      try {
        const res = await fetch("/api/teachers");
        const data = await res.json();
        setTeachers(data);
      } catch (error) {
        console.error("Failed to load teachers:", error);
      }
    }

    loadTeachers();
  }, []);

  return (
    <section
      id="teachers"
      className="bg-[#FCFCFD] py-16 sm:py-20 lg:py-18 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-7 sm:gap-8 mb-10 sm:mb-14 lg:pl-6">

          <div>

            {/* Small Heading */}
            <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[#D4A017] text-xs sm:text-sm font-semibold mb-3 sm:mb-4">
              Our Educators
            </p>

            {/* Main Heading */}
            <h2 className="font-serif font-bold leading-tight">

              <span className="block text-[#082B5C] text-3xl sm:text-4xl">
                Guiding Minds,
              </span>

              <span className="block text-[#D4A017] text-3xl sm:text-4xl mt-1 sm:mt-2">
                Shaping Tomorrow.
              </span>

            </h2>

          </div>

          {/* Button */}
          <Link
            href="/teachers"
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
            "
          >
            View All Teachers

            <ArrowRight
              size={18}
              className="text-[#D4A017] shrink-0"
            />
          </Link>

        </div>

        {/* Teacher Cards */}
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6 lg:gap-5">

          {teachers.map((teacher) => (

            <div
              key={teacher.id}
              className="
                group
                bg-white
                rounded-2xl sm:rounded-3xl
                overflow-hidden
                border
                border-gray-100
                shadow-md
                hover:shadow-2xl
                lg:hover:-translate-y-3
                hover:border-[#D4A017]/40
                transition-all
                duration-500
              "
            >

              {/* Image */}
              <div className="relative h-64 sm:h-60 lg:h-55 overflow-hidden rounded-t-2xl sm:rounded-t-3xl">

                <Image
                  src={teacher.image}
                  alt={teacher.name}
                  fill
                  sizes="(max-width: 420px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className="
                    object-cover
                    transition-transform
                    duration-700
                    lg:group-hover:scale-110
                  "
                />

              </div>

              {/* Content */}
              <div className="p-5 sm:p-6 text-center">

                {/* Name */}
                <h3 className="text-base sm:text-lg font-bold text-[#082B5C]">
                  {teacher.name}
                </h3>

                {/* Subject */}
                <p className="text-gray-500 text-sm mt-2">
                  {teacher.subject}
                </p>

                {/* Description */}
                {teacher.description && (
                  <p className="text-gray-400 text-xs mt-1 line-clamp-2 leading-5">
                    {teacher.description}
                  </p>
                )}

                {/* Divider */}
                <div className="w-12 h-[2px] bg-[#D4A017] mx-auto my-4 sm:my-5 rounded-full" />

                {/* Social Icons */}
                <div className="flex justify-center gap-3">

                  <a
                    href="#"
                    aria-label={`${teacher.name} Facebook`}
                    className="
                      w-9 h-9
                      rounded-full
                      border
                      border-gray-200
                      flex
                      items-center
                      justify-center
                      text-[#082B5C]
                      hover:bg-[#082B5C]
                      hover:text-white
                      hover:border-[#082B5C]
                      transition
                    "
                  >
                    <FaFacebookF size={15} />
                  </a>

                  <a
                    href="#"
                    aria-label={`${teacher.name} LinkedIn`}
                    className="
                      w-9 h-9
                      rounded-full
                      border
                      border-gray-200
                      flex
                      items-center
                      justify-center
                      text-[#082B5C]
                      hover:bg-[#082B5C]
                      hover:text-white
                      hover:border-[#082B5C]
                      transition
                    "
                  >
                    <FaLinkedinIn size={15} />
                  </a>

                  <a
                    href="#"
                    aria-label={`${teacher.name} X`}
                    className="
                      w-9 h-9
                      rounded-full
                      border
                      border-gray-200
                      flex
                      items-center
                      justify-center
                      text-[#082B5C]
                      hover:bg-[#082B5C]
                      hover:text-white
                      hover:border-[#082B5C]
                      transition
                    "
                  >
                    <FaXTwitter size={15} />
                  </a>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}
