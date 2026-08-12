

import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { 
  ArrowLeft, 
  GraduationCap,
  BookOpen,
  Users,
  Award,
  ArrowRight 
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

      {/* Hero */}
      <section className="bg-[#082B5C] py-10">
        <div className="max-w-7xl mx-auto px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#D4A017] hover:text-white transition"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <p className="uppercase tracking-[3px] text-[#D4A017] mt-8 font-semibold">
            Academic Programs
          </p>

          <h1 className="mt-4 text-4xl font-serif font-bold text-white">
            Explore Our Programs
          </h1>

          <p className="mt-6 text-gray-300 max-w-2xl leading-8">
            Prepare for Pakistan's leading university entrance examinations
            with experienced teachers, structured classes, and regular mock
            tests.
          </p>
        </div>
      </section>

      {/* Why Choose Our Programs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="rounded-3xl bg-[#F8FAFC] p-8 shadow-md hover:shadow-lg transition-shadow">
              <GraduationCap className="text-[#D4A017]" size={42} />
              <h3 className="mt-5 text-2xl font-bold text-[#082B5C]">
                Expert Teachers
              </h3>
            </div>

            <div className="rounded-3xl bg-[#F8FAFC] p-8 shadow-md hover:shadow-lg transition-shadow">
              <BookOpen className="text-[#D4A017]" size={42} />
              <h3 className="mt-5 text-2xl font-bold text-[#082B5C]">
                Modern Curriculum
              </h3>
            </div>

            <div className="rounded-3xl bg-[#F8FAFC] p-8 shadow-md hover:shadow-lg transition-shadow">
              <Users className="text-[#D4A017]" size={42} />
              <h3 className="mt-5 text-2xl font-bold text-[#082B5C]">
                Small Classes
              </h3>
            </div>

            <div className="rounded-3xl bg-[#F8FAFC] p-8 shadow-md hover:shadow-lg transition-shadow">
              <Award className="text-[#D4A017]" size={42} />
              <h3 className="mt-5 text-2xl font-bold text-[#082B5C]">
                Certified Programs
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* First Row */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {programs.slice(0, 3).map((program: any) => (
              <div
                key={program.id}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 w-full max-w-[340px]"
              >
                <div className="relative h-44">
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    className="object-cover"
                  />
                  <span className="absolute top-4 left-4 bg-[#D4A017] text-white text-xs px-3 py-1 rounded-full">
                    {program.category}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#082B5C]">
                    {program.title}
                  </h3>
                  
                  

                  {program.description && (
                    <p className="mt-2 text-gray-500 text-sm leading-relaxed">
                      {program.description}
                    </p>
                  )}

                  <Link
                    href="/enquire"
                    className="mt-6 inline-flex items-center gap-2 text-[#082B5C] font-semibold hover:text-[#D4A017] transition"
                  >
                    Enquire Now
                    <ArrowRight size={18} className="text-[#D4A017]" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Second Row */}
          <div className="flex justify-center gap-8 mt-8 flex-wrap">
            {programs.slice(3).map((program: any) => (
              <div
                key={program.id}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 w-full max-w-[340px]"
              >
                <div className="relative h-44">
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    className="object-cover"
                  />
                  <span className="absolute top-4 left-4 bg-[#D4A017] text-white text-xs px-3 py-1 rounded-full">
                    {program.category}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#082B5C]">
                    {program.title}
                  </h3>
                  
                  

                  {program.description && (
                    <p className="mt-2 text-gray-500 text-sm leading-relaxed">
                      {program.description}
                    </p>
                  )}

                  <Link
                    href="/enquire"
                    className="mt-6 inline-flex items-center gap-2 text-[#082B5C] font-semibold hover:text-[#D4A017] transition"
                  >
                    Enquire Now
                    <ArrowRight size={18} className="text-[#D4A017]" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Empty state */}
          {programs.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No programs available yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#082B5C] py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif font-bold text-white">
            Ready to Begin Your Journey?
          </h2>

          <p className="mt-6 text-gray-300 text-lg">
            Choose the program that matches your goals and let our expert
            faculty guide you toward success.
          </p>

          <div className="mt-10 flex justify-center gap-5 flex-wrap">
            <Link
              href="/enquire"
              className="bg-[#D4A017] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#bf8f14] transition"
            >
              Enquire Now
            </Link>

            <Link
              href="/send-message"
              className="border border-white text-white px-8 py-4 rounded-xl hover:bg-white hover:text-[#082B5C] transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}