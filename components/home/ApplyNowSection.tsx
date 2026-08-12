"use client";

import Link from "next/link";
import { GraduationCap, ArrowRight } from "lucide-react";

export default function ApplyNowSection() {
  return (
    <section className="py-6 bg-[#082B5C]">
      <div className="max-w-7xl mx-auto px-6">

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

          <div className="grid lg:grid-cols-2">

            {/* Left */}
            <div className="p-3 flex flex-col justify-center">

              <p className="uppercase tracking-[2px] text-[#D4A017] font-semibold">
                Admissions Open
              </p>

              <h2 className="mt-3 text-4xl lg:text-3xl font-serif font-bold text-[#082B5C] leading-tight">
                Start Your Journey
                <span className="block text-[#D4A017]">
                  With Nexora Academy
                </span>
              </h2>

              <p className="mt-5 text-gray-600 leading-7">
                Join one of Pakistan's leading preparation academies for
                MDCAT, ECAT, Computer Science Entry Tests, and other
                university admissions. Learn from experienced teachers,
                practice with regular mock exams, and achieve your dream
                university.
              </p>

              <div className="mt-10 flex flex-wrap gap-5">

                <Link
                  href="/apply"
                  className="bg-[#082B5C] hover:bg-[#061f45] transition text-white px-8 py-3 rounded-xl flex items-center gap-3 font-semibold"
                >
                  Apply Now

                  <ArrowRight
                    size={18}
                    className="text-[#D4A017]"
                  />
                </Link>

                <Link
                  href="/programs"
                  className="border-2 border-[#082B5C] text-[#082B5C] hover:bg-[#082B5C] hover:text-white transition px-8 py-3 rounded-xl font-semibold"
                >
                  Explore Programs
                </Link>

              </div>

            </div>

            {/* Right */}

            <div className="bg-[#D4A017] flex items-center justify-center p-4">

              <div className="text-center text-white">

                <div className="w-15 h-15 mx-auto rounded-full bg-white/20 flex items-center justify-center">

                  <GraduationCap size={56} />

                </div>

                <h3 className="mt-8 text-2xl font-bold">
                  Admissions 2026
                </h3>

                <p className="mt-4 text-lg leading-6">
                  Secure your seat today and begin your preparation with
                  Pakistan's experienced faculty.
                </p>

                <div className="mt-10 grid grid-cols-2 gap-6">

                  <div>
                    <h4 className="text-3xl font-bold">
                      1000+
                    </h4>
                    <p className="mt-1">
                      Students
                    </p>
                  </div>

                  <div>
                    <h4 className="text-3xl font-bold">
                      15+
                    </h4>
                    <p className="mt-1">
                      Programs
                    </p>
                  </div>

                  <div>
                    <h4 className="text-3xl font-bold">
                      50+
                    </h4>
                    <p className="mt-1">
                      Teachers
                    </p>
                  </div>

                  <div>
                    <h4 className="text-3xl font-bold">
                      95%
                    </h4>
                    <p className="mt-1">
                      Success Rate
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}