
import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import {
  ArrowLeft,
  Users,
  BookOpen,
  Award,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

export default async function TeachersPage() {
  // Fetch teachers from PostgreSQL
  const teachers = await prisma.teacher.findMany({
    orderBy: {
      id: "asc",
    },
  });

  return (
    <main className="bg-[#F8FAFC] min-h-screen overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="bg-[#082B5C] py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#D4A017] hover:text-white transition text-sm sm:text-base"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[#D4A017] mt-6 sm:mt-8 font-semibold text-xs sm:text-sm">
            Meet Our Faculty
          </p>

          <h1 className="mt-3 sm:mt-4 text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white leading-tight">
            Our Expert Teachers
          </h1>

          <p className="mt-4 sm:mt-6 text-gray-300 max-w-2xl text-sm sm:text-base leading-7 sm:leading-8">
            Learn from experienced educators dedicated to helping
            every student achieve academic excellence.
          </p>

        </div>
      </section>


      {/* ================= WHY CHOOSE OUR TEACHERS ================= */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">

            {/* Qualified Experts */}
            <div className="rounded-2xl sm:rounded-3xl bg-[#F8FAFC] p-6 sm:p-8 shadow-md hover:shadow-lg transition-shadow">
              <GraduationCap
                className="text-[#D4A017]"
                size={38}
              />

              <h3 className="mt-4 sm:mt-5 text-xl sm:text-2xl font-bold text-[#082B5C]">
                Qualified Experts
              </h3>

              <p className="mt-2 text-gray-500 text-sm leading-6">
                Highly qualified and experienced educators
              </p>
            </div>


            {/* Subject Specialists */}
            <div className="rounded-2xl sm:rounded-3xl bg-[#F8FAFC] p-6 sm:p-8 shadow-md hover:shadow-lg transition-shadow">
              <BookOpen
                className="text-[#D4A017]"
                size={38}
              />

              <h3 className="mt-4 sm:mt-5 text-xl sm:text-2xl font-bold text-[#082B5C]">
                Subject Specialists
              </h3>

              <p className="mt-2 text-gray-500 text-sm leading-6">
                Deep expertise in their respective fields
              </p>
            </div>


            {/* Student Centered */}
            <div className="rounded-2xl sm:rounded-3xl bg-[#F8FAFC] p-6 sm:p-8 shadow-md hover:shadow-lg transition-shadow">
              <Users
                className="text-[#D4A017]"
                size={38}
              />

              <h3 className="mt-4 sm:mt-5 text-xl sm:text-2xl font-bold text-[#082B5C]">
                Student-Centered
              </h3>

              <p className="mt-2 text-gray-500 text-sm leading-6">
                Focused on student success and growth
              </p>
            </div>


            {/* Award Winning */}
            <div className="rounded-2xl sm:rounded-3xl bg-[#F8FAFC] p-6 sm:p-8 shadow-md hover:shadow-lg transition-shadow">
              <Award
                className="text-[#D4A017]"
                size={38}
              />

              <h3 className="mt-4 sm:mt-5 text-xl sm:text-2xl font-bold text-[#082B5C]">
                Award Winning
              </h3>

              <p className="mt-2 text-gray-500 text-sm leading-6">
                Recognized for teaching excellence
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* ================= TEACHERS ================= */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">

            {teachers.map((teacher: any) => (

              <div
                key={teacher.id}
                className="
                  bg-white
                  rounded-2xl sm:rounded-3xl
                  shadow-lg
                  overflow-hidden
                  hover:shadow-2xl
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  w-full
                "
              >

                {/* Teacher Image */}
                <div className="relative w-full h-64 sm:h-72 lg:h-64">

                  <Image
                    src={teacher.image}
                    alt={teacher.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />

                </div>


                {/* Teacher Info */}
                <div className="p-5 sm:p-6 text-center">

                  <h3 className="text-xl sm:text-2xl font-bold text-[#082B5C] break-words">
                    {teacher.name}
                  </h3>

                  <p className="mt-2 text-[#D4A017] font-semibold text-sm sm:text-base">
                    {teacher.subject}
                  </p>


                  {teacher.description && (
                    <p className="mt-3 text-gray-500 text-sm leading-6">
                      {teacher.description}
                    </p>
                  )}


                  {/* Social Icons */}
                  <div className="flex justify-center gap-3 mt-5">

                    {/* Facebook */}
                    <a
                      href="#"
                      aria-label="Facebook"
                      className="
                        w-9 h-9
                        rounded-full
                        border border-gray-200
                        flex items-center justify-center
                        text-[#082B5C]
                        hover:bg-[#082B5C]
                        hover:text-white
                        hover:border-[#082B5C]
                        transition
                      "
                    >
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    </a>


                    {/* LinkedIn */}
                    <a
                      href="#"
                      aria-label="LinkedIn"
                      className="
                        w-9 h-9
                        rounded-full
                        border border-gray-200
                        flex items-center justify-center
                        text-[#082B5C]
                        hover:bg-[#082B5C]
                        hover:text-white
                        hover:border-[#082B5C]
                        transition
                      "
                    >
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774.792 0 1.771 0h20.454z" />
                      </svg>
                    </a>


                    {/* X */}
                    <a
                      href="#"
                      aria-label="X"
                      className="
                        w-9 h-9
                        rounded-full
                        border border-gray-200
                        flex items-center justify-center
                        text-[#082B5C]
                        hover:bg-[#082B5C]
                        hover:text-white
                        hover:border-[#082B5C]
                        transition
                      "
                    >
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    </a>

                  </div>


                  {/* Learn More */}
                  <Link
                    href="/enquire"
                    className="
                      mt-5
                      inline-flex
                      items-center
                      gap-2
                      text-[#082B5C]
                      font-semibold
                      text-sm sm:text-base
                      hover:text-[#D4A017]
                      transition
                    "
                  >
                    Enquire Now

                    <ArrowRight
                      size={18}
                      className="text-[#D4A017]"
                    />

                  </Link>

                </div>

              </div>

            ))}

          </div>


          {/* Empty State */}
          {teachers.length === 0 && (
            <div className="text-center py-16 sm:py-20">

              <p className="text-gray-500 text-base sm:text-lg">
                No teachers available yet.
              </p>

            </div>
          )}

        </div>
      </section>


      {/* ================= CTA ================= */}
      <section className="bg-[#082B5C] py-14 sm:py-16 lg:py-20">

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white leading-tight">
            Learn From The Best
          </h2>

          <p className="mt-5 sm:mt-6 text-gray-300 text-sm sm:text-base lg:text-lg leading-7 sm:leading-8">
            Our experienced faculty is committed to helping every
            student succeed in competitive examinations.
          </p>


          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-5 mt-8 sm:mt-10">

            <Link
              href="/enquire"
              className="
                bg-[#D4A017]
                px-6 sm:px-8
                py-3.5 sm:py-4
                rounded-xl
                text-white
                font-semibold
                hover:bg-[#bf8f14]
                transition
                text-center
              "
            >
              Enquire Now
            </Link>

            <Link
              href="/send-message"
              className="
                border border-white
                px-6 sm:px-8
                py-3.5 sm:py-4
                rounded-xl
                text-white
                hover:bg-white
                hover:text-[#082B5C]
                transition
                text-center
              "
            >
              Contact Us
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}
