
import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import {
  ArrowLeft,
  GraduationCap,
  BookOpen,
  Users,
  Award,
  ArrowRight,
} from "lucide-react";

export default async function ProgramsPage() {
  // Fetch programs from PostgreSQL
  const programs = await prisma.program.findMany({
    orderBy: {
      id: "asc",
    },
  });

  return (
    <main className="bg-[#F8FAFC] min-h-screen">

      {/* ================= HERO ================= */}
      <section className="bg-[#082B5C] py-10 sm:py-12 lg:py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#D4A017] hover:text-white transition text-sm sm:text-base"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[#D4A017] mt-7 sm:mt-8 font-semibold text-xs sm:text-sm">
            Academic Programs
          </p>

          <h1 className="mt-3 sm:mt-4 text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
            Explore Our Programs
          </h1>

          <p className="mt-5 sm:mt-6 text-gray-300 max-w-2xl leading-7 sm:leading-8 text-sm sm:text-base">
            Prepare for Pakistan's leading university entrance examinations
            with experienced teachers, structured classes, and regular mock
            tests.
          </p>

        </div>
      </section>


      {/* ================= WHY CHOOSE OUR PROGRAMS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">

            {/* Card 1 */}
            <div className="rounded-2xl sm:rounded-3xl bg-[#F8FAFC] p-6 sm:p-7 lg:p-8 shadow-md hover:shadow-lg transition-shadow">
              <GraduationCap
                className="text-[#D4A017]"
                size={40}
              />

              <h3 className="mt-4 sm:mt-5 text-xl sm:text-2xl font-bold text-[#082B5C]">
                Expert Teachers
              </h3>

              <p className="mt-2 text-gray-500 text-sm leading-6">
                Learn from experienced teachers who understand competitive
                entrance examinations.
              </p>
            </div>


            {/* Card 2 */}
            <div className="rounded-2xl sm:rounded-3xl bg-[#F8FAFC] p-6 sm:p-7 lg:p-8 shadow-md hover:shadow-lg transition-shadow">
              <BookOpen
                className="text-[#D4A017]"
                size={40}
              />

              <h3 className="mt-4 sm:mt-5 text-xl sm:text-2xl font-bold text-[#082B5C]">
                Modern Curriculum
              </h3>

              <p className="mt-2 text-gray-500 text-sm leading-6">
                Updated course material designed according to modern entry
                test requirements.
              </p>
            </div>


            {/* Card 3 */}
            <div className="rounded-2xl sm:rounded-3xl bg-[#F8FAFC] p-6 sm:p-7 lg:p-8 shadow-md hover:shadow-lg transition-shadow">
              <Users
                className="text-[#D4A017]"
                size={40}
              />

              <h3 className="mt-4 sm:mt-5 text-xl sm:text-2xl font-bold text-[#082B5C]">
                Small Classes
              </h3>

              <p className="mt-2 text-gray-500 text-sm leading-6">
                Smaller classes allow teachers to provide better individual
                attention to students.
              </p>
            </div>


            {/* Card 4 */}
            <div className="rounded-2xl sm:rounded-3xl bg-[#F8FAFC] p-6 sm:p-7 lg:p-8 shadow-md hover:shadow-lg transition-shadow">
              <Award
                className="text-[#D4A017]"
                size={40}
              />

              <h3 className="mt-4 sm:mt-5 text-xl sm:text-2xl font-bold text-[#082B5C]">
                Certified Programs
              </h3>

              <p className="mt-2 text-gray-500 text-sm leading-6">
                Structured programs designed to help students prepare
                confidently for their exams.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* ================= PROGRAMS ================= */}
      <section className="py-14 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

          {programs.length > 0 ? (
            <div
              className="
                grid
                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-3
                gap-6
                sm:gap-7
                lg:gap-8
                justify-items-center
              "
            >

              {programs.map((program: any) => (

                <div
                  key={program.id}
                  className="
                    bg-white
                    rounded-2xl
                    sm:rounded-3xl
                    overflow-hidden
                    shadow-lg
                    hover:shadow-2xl
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    sm:hover:-translate-y-2
                    w-full
                    max-w-[380px]
                    flex
                    flex-col
                  "
                >

                  {/* Image */}
                  <div className="relative h-48 sm:h-52 lg:h-56 w-full">

                    <Image
                      src={program.image}
                      alt={program.title}
                      fill
                      sizes="
                        (max-width: 640px) 100vw,
                        (max-width: 1024px) 50vw,
                        33vw
                      "
                      className="object-cover"
                    />

                    {/* Category */}
                    {program.category && (
                      <span
                        className="
                          absolute
                          top-3
                          left-3
                          sm:top-4
                          sm:left-4
                          bg-[#D4A017]
                          text-white
                          text-xs
                          sm:text-sm
                          px-3
                          py-1.5
                          rounded-full
                          shadow-md
                        "
                      >
                        {program.category}
                      </span>
                    )}

                  </div>


                  {/* Content */}
                  <div className="p-5 sm:p-6 flex flex-col flex-1">

                    <h3 className="text-xl sm:text-2xl font-bold text-[#082B5C] leading-tight">
                      {program.title}
                    </h3>

                    {program.description && (
                      <p className="mt-3 text-gray-500 text-sm sm:text-base leading-6 sm:leading-7">
                        {program.description}
                      </p>
                    )}

                    {/* Button */}
                    <div className="mt-auto pt-5">

                      <Link
                        href="/enquire"
                        className="
                          inline-flex
                          items-center
                          gap-2
                          text-[#082B5C]
                          font-semibold
                          text-sm
                          sm:text-base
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

                </div>

              ))}

            </div>
          ) : (

            /* Empty state */
            <div className="text-center py-16 sm:py-20">

              <p className="text-gray-500 text-base sm:text-lg">
                No programs available yet.
              </p>

            </div>

          )}

        </div>
      </section>


      {/* ================= CTA ================= */}
      <section className="bg-[#082B5C] py-16 sm:py-20 lg:py-24">

        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 text-center">

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white leading-tight">
            Ready to Begin Your Journey?
          </h2>

          <p className="mt-5 sm:mt-6 text-gray-300 text-base sm:text-lg leading-7 sm:leading-8 max-w-3xl mx-auto">
            Choose the program that matches your goals and let our expert
            faculty guide you toward success.
          </p>


          {/* Buttons */}
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row justify-center gap-3 sm:gap-5">

            <Link
              href="/enquire"
              className="
                w-full
                sm:w-auto
                bg-[#D4A017]
                text-white
                px-7
                sm:px-8
                py-3.5
                sm:py-4
                rounded-xl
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
                w-full
                sm:w-auto
                border
                border-white
                text-white
                px-7
                sm:px-8
                py-3.5
                sm:py-4
                rounded-xl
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
