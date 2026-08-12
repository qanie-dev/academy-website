"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { Trophy, ChevronLeft, ChevronRight } from "lucide-react";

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
        // Filter only featured students for the homepage
        const featuredStudents = data.filter((student: RisingStar) => student.featured === true);
        setStudents(featuredStudents);
      } catch (error) {
        console.error("Error loading rising stars:", error);
      } finally {
        setLoading(false);
      }
    }

    loadStudents();
  }, []);

  // Show loading state
  if (loading) {
    return (
      <section className="bg-white py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="animate-pulse">
            <div className="h-4 w-24 bg-gray-200 rounded mx-auto mb-4"></div>
            <div className="h-10 w-64 bg-gray-200 rounded mx-auto mb-6"></div>
            <div className="h-6 w-96 bg-gray-200 rounded mx-auto"></div>
          </div>
        </div>
      </section>
    );
  }

  // Don't render if no featured students
  if (students.length === 0) {
    return null;
  }

  return (
    <section className="bg-white py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="uppercase tracking-[3px] text-[#D4A017] font-semibold text-sm">
            Our Pride
          </p>

          <h2 className="mt-4 font-serif text-4xl lg:text-4xl font-bold">
            <span className="text-[#082B5C]">
              Meet Our
            </span>
            <span className="text-[#D4A017] block mt-2">
              Rising Stars
            </span>
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-gray-600 leading-8">
            Celebrating the achievements of our brilliant students who have
            secured outstanding positions in competitive examinations.
          </p>
        </div>

        <div className="relative">
          <button 
            className="stars-prev absolute -left-2 top-1/2 -translate-y-1/2 z-20 bg-[#082B5C] hover:bg-[#061f45] w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition"
            aria-label="Previous slide"
          >
            <ChevronLeft className="text-[#D4A017]" size={24} />
          </button>

          <button 
            className="stars-next absolute -right-2 top-1/2 -translate-y-1/2 z-20 bg-[#082B5C] hover:bg-[#061f45] w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition"
            aria-label="Next slide"
          >
            <ChevronRight className="text-[#D4A017]" size={24} />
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
            spaceBetween={30}
            loop={students.length > 3}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              640: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
          >
            {students.map((student) => (
              <SwiperSlide key={student.id}>
                <div className="bg-[#F8FAFC] rounded-3xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group w-[280px] mx-auto">
                  <div className="relative h-70 overflow-hidden">
                    <Image
                      src={student.image}
                      alt={student.name}
                      fill
                      className="object-contain group-hover:scale-104 transition duration-500"
                    />
                  </div>

                  <div className="p-7">
                    <div className="flex items-center gap-2 text-[#D4A017]">
                      <Trophy size={22} />
                      <span className="font-semibold">
                        {student.position}
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-bold text-[#082B5C]">
                      {student.name}
                    </h3>

                    <p className="mt-2 text-gray-600">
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