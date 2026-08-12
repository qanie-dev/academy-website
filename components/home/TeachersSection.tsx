"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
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
      const res = await fetch("/api/teachers");
      const data = await res.json();
      setTeachers(data);
    }

    loadTeachers();
  }, []);

  return (
    <section 
      id="teachers"
      className="bg-[#FCFCFD] py-20 lg:py-18"
    >
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8 mb-14 lg:pl-6">
          <div>
            <p className="uppercase tracking-[3px] text-[#D4A017] text-sm font-semibold mb-4">
              Our Educators
            </p>
            <h2 className="font-serif font-bold leading-tight">
              <span className="block text-[#082B5C] text-4xl lg:text-4xl">
                Guiding Minds,
              </span>
              <span className="block text-[#D4A017] text-4xl lg:text-4xl mt-2">
                Shaping Tomorrow.
              </span>
            </h2>
          </div>

          <Link
            href="/teachers"
            className="bg-[#082B5C] hover:bg-[#061f45] transition text-white px-6 py-3 rounded-xl flex items-center gap-3 font-semibold"
          >
            View All Teachers
            <ArrowRight
              size={18}
              className="text-[#D4A017]"
            />
          </Link>
        </div>

        {/* Teacher Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {teachers.map((teacher) => (
            <div
              key={teacher.id}
              className="
                group
                bg-white
                rounded-3xl
                overflow-hidden
                border
                border-gray-100
                shadow-md
                hover:shadow-2xl
                hover:-translate-y-3
                hover:border-[#D4A017]/40
                transition-all
                duration-500
              "
            >
              {/* Image */}
              <div className="relative h-55 overflow-hidden rounded-t-3xl">
                <Image
                  src={teacher.image}
                  alt={teacher.name}
                  fill
                  className="
                    object-cover
                    transition-transform
                    duration-700
                    group-hover:scale-110
                  "
                />
              </div>

              {/* Content */}
              <div className="p-6 text-center">
                {/* Name */}
                <h3 className="text-lg font-bold text-[#082B5C]">
                  {teacher.name}
                </h3>

                {/* Subject */}
                <p className="text-gray-500 text-sm mt-2">
                  {teacher.subject}
                </p>

                {/* Description */}
                {teacher.description && (
                  <p className="text-gray-400 text-xs mt-1 line-clamp-2">
                    {teacher.description}
                  </p>
                )}

                {/* Divider */}
                <div className="w-12 h-[2px] bg-[#D4A017] mx-auto my-5 rounded-full"></div>

                {/* Social Icons */}
                <div className="flex justify-center gap-3">
                  <a
                    href="#"
                    className="
                      w-9
                      h-9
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
                    <FaFacebookF size={16} />
                  </a>

                  <a
                    href="#"
                    className="
                      w-9
                      h-9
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
                    <FaLinkedinIn size={16} />
                  </a>

                  <a
                    href="#"
                    className="
                      w-9
                      h-9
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
                    <FaXTwitter size={16} />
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