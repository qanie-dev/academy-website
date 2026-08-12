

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
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default async function TeachersPage() {
  // Fetch teachers from PostgreSQL
  const teachers = await prisma.teacher.findMany({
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

          <p className="uppercase tracking-[2px] text-[#D4A017] mt-6 font-semibold">
            Meet Our Faculty
          </p>

          <h1 className="mt-4 text-4xl font-serif font-bold text-white">
            Our Expert Teachers
          </h1>

          <p className="mt-6 text-gray-300 max-w-2xl leading-8">
            Learn from experienced educators dedicated to helping
            every student achieve academic excellence.
          </p>
        </div>
      </section>

      {/* Why Choose Our Teachers */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="rounded-3xl bg-[#F8FAFC] p-8 shadow-md hover:shadow-lg transition-shadow">
              <GraduationCap className="text-[#D4A017]" size={42} />
              <h3 className="mt-5 text-2xl font-bold text-[#082B5C]">
                Qualified Experts
              </h3>
              <p className="mt-2 text-gray-500 text-sm">
                Highly qualified and experienced educators
              </p>
            </div>

            <div className="rounded-3xl bg-[#F8FAFC] p-8 shadow-md hover:shadow-lg transition-shadow">
              <BookOpen className="text-[#D4A017]" size={42} />
              <h3 className="mt-5 text-2xl font-bold text-[#082B5C]">
                Subject Specialists
              </h3>
              <p className="mt-2 text-gray-500 text-sm">
                Deep expertise in their respective fields
              </p>
            </div>

            <div className="rounded-3xl bg-[#F8FAFC] p-8 shadow-md hover:shadow-lg transition-shadow">
              <Users className="text-[#D4A017]" size={42} />
              <h3 className="mt-5 text-2xl font-bold text-[#082B5C]">
                Student-Centered
              </h3>
              <p className="mt-2 text-gray-500 text-sm">
                Focused on student success and growth
              </p>
            </div>

            <div className="rounded-3xl bg-[#F8FAFC] p-8 shadow-md hover:shadow-lg transition-shadow">
              <Award className="text-[#D4A017]" size={42} />
              <h3 className="mt-5 text-2xl font-bold text-[#082B5C]">
                Award Winning
              </h3>
              <p className="mt-2 text-gray-500 text-sm">
                Recognized for teaching excellence
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Teachers */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* First Row */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {teachers.slice(0, 3).map((teacher: any) => (
              <div
                key={teacher.id}
                className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 hover:-translate-y-2 w-full max-w-[300px]"
              >
                <div className="relative h-64">
                  <Image
                    src={teacher.image}
                    alt={teacher.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-5 text-center">
                  <h3 className="text-xl font-bold text-[#082B5C]">
                    {teacher.name}
                  </h3>
                  
                  <p className="mt-2 text-[#D4A017] font-semibold">
                    {teacher.subject}
                  </p>

                  {teacher.description && (
                    <p className="mt-2 text-gray-500 text-sm leading-relaxed">
                      {teacher.description}
                    </p>
                  )}

                  <div className="flex justify-center gap-3 mt-5">
                    <a
                      href="#"
                      className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-[#082B5C] hover:bg-[#082B5C] hover:text-white hover:border-[#082B5C] transition"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </a>

                    <a
                      href="#"
                      className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-[#082B5C] hover:bg-[#082B5C] hover:text-white hover:border-[#082B5C] transition"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>

                    <a
                      href="#"
                      className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-[#082B5C] hover:bg-[#082B5C] hover:text-white hover:border-[#082B5C] transition"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                    </a>
                  </div>

                  <Link
                    href="/enquire"
                    className="mt-5 inline-flex items-center gap-2 text-[#082B5C] font-semibold hover:text-[#D4A017] transition"
                  >
                    Learn More
                    <ArrowRight size={18} className="text-[#D4A017]" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Second Row */}
          <div className="flex justify-center gap-8 mt-8 flex-wrap">
            {teachers.slice(3).map((teacher: any) => (
              <div
                key={teacher.id}
                className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 hover:-translate-y-2 w-full max-w-[300px]"
              >
                <div className="relative h-64">
                  <Image
                    src={teacher.image}
                    alt={teacher.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-5 text-center">
                  <h3 className="text-xl font-bold text-[#082B5C]">
                    {teacher.name}
                  </h3>
                  
                  <p className="mt-2 text-[#D4A017] font-semibold">
                    {teacher.subject}
                  </p>

                  {teacher.description && (
                    <p className="mt-2 text-gray-500 text-sm leading-relaxed">
                      {teacher.description}
                    </p>
                  )}

                  <div className="flex justify-center gap-3 mt-5">
                    <a
                      href="#"
                      className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-[#082B5C] hover:bg-[#082B5C] hover:text-white hover:border-[#082B5C] transition"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </a>

                    <a
                      href="#"
                      className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-[#082B5C] hover:bg-[#082B5C] hover:text-white hover:border-[#082B5C] transition"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>

                    <a
                      href="#"
                      className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-[#082B5C] hover:bg-[#082B5C] hover:text-white hover:border-[#082B5C] transition"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                    </a>
                  </div>

                  <Link
                    href="/enquire"
                    className="mt-5 inline-flex items-center gap-2 text-[#082B5C] font-semibold hover:text-[#D4A017] transition"
                  >
                    Enquire Now
                    <ArrowRight size={18} className="text-[#D4A017]" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Empty state */}
          {teachers.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No teachers available yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#082B5C] py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif font-bold text-white">
            Learn From The Best
          </h2>

          <p className="mt-6 text-gray-300 text-lg">
            Our experienced faculty is committed to helping every
            student succeed in competitive examinations.
          </p>

          <div className="flex justify-center gap-5 mt-10 flex-wrap">
            <Link
              href="/enquire"
              className="bg-[#D4A017] px-8 py-4 rounded-xl text-white font-semibold hover:bg-[#bf8f14] transition"
            >
              Enquire Now
            </Link>

            <Link
              href="/send-message"
              className="border border-white px-8 py-4 rounded-xl text-white hover:bg-white hover:text-[#082B5C] transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}