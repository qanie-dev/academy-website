
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import {
  Trophy,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";

interface RisingStar {
  id: number;
  name: string;
  program: string;
  position: string;
  image: string;
  featured: boolean;
}

export default function RisingStars() {
  const [students, setStudents] = useState<RisingStar[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStudents() {
      try {
        const res = await fetch("/api/rising-stars");
        const data = await res.json();

        const featuredStudents = data.filter(
          (student: RisingStar) => student.featured === true
        );

        setStudents(featuredStudents);
      } catch (error) {
        console.error("Error loading rising stars:", error);
      } finally {
        setLoading(false);
      }
    }

    loadStudents();
  }, []);

  /* Loading state */
  if (loading) {
    return (
      <section className="bg-white py-16 sm:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 text-center">

          <div className="animate-pulse">

            <div className="h-4 w-24 bg-gray-200 rounded mx-auto mb-4" />

            <div className="h-8 sm:h-10 w-56 sm:w-64 bg-gray-200 rounded mx-auto mb-6" />

            <div className="h-5 sm:h-6 w-full max-w-md bg-gray-200 rounded mx-auto" />

          </div>

        </div>
      </section>
    );
  }

  /* Don't render if no featured students */
  if (students.length === 0) {
    return null;
  }

  return (
    <section className="bg-white py-16 sm:py-20 overflow-hidden">

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-9 sm:mb-14">

          <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[#D4A017] font-semibold text-xs sm:text-sm">
            Our Pride
          </p>

          <h2 className="mt-3 sm:mt-4 font-serif text-3xl sm:text-4xl font-bold">

            <span className="text-[#082B5C]">
              Meet Our
            </span>

            <span className="text-[#D4A017] block mt-1 sm:mt-2">
              Rising Stars
            </span>

          </h2>

          <p className="mt-4 sm:mt-6 max-w-2xl mx-auto text-gray-600 text-sm sm:text-base leading-7 sm:leading-8">
            Celebrating the achievements of our brilliant students who have
            secured outstanding positions in competitive examinations.
          </p>

        </div>

        {/* Slider */}
        <div className="relative px-0 sm:px-6 lg:px-8">

          {/* Previous */}
          <button
            className="
              stars-prev
              absolute
              left-0 sm:left-1 lg:left-0
              top-1/2
              -translate-y-1/2
              z-20
              bg-[#082B5C]
              hover:bg-[#061f45]
              w-9 h-9 sm:w-11 sm:h-11
              rounded-full
              flex
              items-center
              justify-center
              shadow-lg
              transition
            "
            aria-label="Previous slide"
          >
            <ChevronLeft
              className="text-[#D4A017]"
              size={20}
            />
          </button>

          {/* Next */}
          <button
            className="
              stars-next
              absolute
              right-0 sm:right-1 lg:right-0
              top-1/2
              -translate-y-1/2
              z-20
              bg-[#082B5C]
              hover:bg-[#061f45]
              w-9 h-9 sm:w-11 sm:h-11
              rounded-full
              flex
              items-center
              justify-center
              shadow-lg
              transition
            "
            aria-label="Next slide"
          >
            <ChevronRight
              className="text-[#D4A017]"
              size={20}
            />
          </button>

          <Swiper
            modules={[Navigation, Autoplay]}
            navigation={{
              prevEl: ".stars-prev",
              nextEl: ".stars-next",
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            spaceBetween={16}
            loop={students.length > 3}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 12,
              },
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
          >

            {students.map((student) => (

              <SwiperSlide key={student.id}>

                <div
                  className="
                    bg-[#F8FAFC]
                    rounded-2xl sm:rounded-3xl
                    shadow-md
                    hover:shadow-2xl
                    transition-all
                    duration-300
                    overflow-hidden
                    group
                    w-full
                    max-w-[300px]
                    mx-auto
                  "
                >

                  {/* Student Image */}
                  <div className="relative h-64 sm:h-72 overflow-hidden">

                    <Image
                      src={student.image}
                      alt={student.name}
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                      className="
                        object-contain
                        lg:group-hover:scale-105
                        transition
                        duration-500
                      "
                    />

                  </div>

                  {/* Content */}
                  <div className="p-5 sm:p-7">

                    {/* Position */}
                    <div className="flex items-center gap-2 text-[#D4A017]">

                      <Trophy size={20} />

                      <span className="font-semibold text-sm sm:text-base">
                        {student.position}
                      </span>

                    </div>

                    {/* Name */}
                    <h3 className="mt-3 sm:mt-4 text-xl sm:text-2xl font-bold text-[#082B5C]">
                      {student.name}
                    </h3>

                    {/* Program */}
                    <p className="mt-2 text-gray-600 text-sm sm:text-base">
                      {student.program}
                    </p>

                  </div>

                </div>

              </SwiperSlide>

            ))}

          </Swiper>

        </div>

      </div>

    </section>
  );
}
