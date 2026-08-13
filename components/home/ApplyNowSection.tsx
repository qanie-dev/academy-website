
"use client";

import Link from "next/link";
import { GraduationCap, ArrowRight } from "lucide-react";

export default function ApplyNowSection() {
  return (
    <section className="py-8 sm:py-10 lg:py-12 bg-[#082B5C] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden">

          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* LEFT */}
            <div className="p-6 sm:p-8 lg:p-12 flex flex-col justify-center">

              <p className="uppercase tracking-[2px] text-[#D4A017] font-semibold text-xs sm:text-sm">
                Admissions Open
              </p>

              <h2
                className="
                  mt-3
                  text-3xl
                  sm:text-4xl
                  lg:text-4xl
                  font-serif
                  font-bold
                  text-[#082B5C]
                  leading-tight
                "
              >
                Start Your Journey

                <span className="block text-[#D4A017] mt-1">
                  With Nexora Academy
                </span>
              </h2>

              <p
                className="
                  mt-4
                  sm:mt-5
                  text-gray-600
                  text-sm
                  sm:text-base
                  leading-7
                "
              >
                Join one of Pakistan's leading preparation academies for
                MDCAT, ECAT, Computer Science Entry Tests, and other
                university admissions. Learn from experienced teachers,
                practice with regular mock exams, and achieve your dream
                university.
              </p>

              {/* Buttons */}
              <div
                className="
                  mt-7
                  sm:mt-9
                  flex
                  flex-col
                  xs:flex-row
                  sm:flex-row
                  gap-3
                  sm:gap-4
                "
              >

                <Link
                  href="/apply"
                  className="
                    bg-[#082B5C]
                    hover:bg-[#061f45]
                    transition
                    text-white
                    px-6
                    sm:px-8
                    py-3
                    rounded-xl
                    flex
                    items-center
                    justify-center
                    gap-3
                    font-semibold
                    w-full
                    sm:w-auto
                  "
                >
                  Apply Now

                  <ArrowRight
                    size={18}
                    className="text-[#D4A017]"
                  />
                </Link>

                <Link
                  href="/programs"
                  className="
                    border-2
                    border-[#082B5C]
                    text-[#082B5C]
                    hover:bg-[#082B5C]
                    hover:text-white
                    transition
                    px-6
                    sm:px-8
                    py-3
                    rounded-xl
                    font-semibold
                    flex
                    items-center
                    justify-center
                    w-full
                    sm:w-auto
                  "
                >
                  Explore Programs
                </Link>

              </div>

            </div>

            {/* RIGHT */}
            <div
              className="
                bg-[#D4A017]
                flex
                items-center
                justify-center
                p-7
                sm:p-10
                lg:p-12
              "
            >

              <div className="text-center text-white w-full">

                {/* Icon */}
                <div
                  className="
                    w-16
                    h-16
                    sm:w-20
                    sm:h-20
                    mx-auto
                    rounded-full
                    bg-white/20
                    flex
                    items-center
                    justify-center
                  "
                >
                  <GraduationCap
                    size={42}
                    className="sm:w-14 sm:h-14"
                  />
                </div>

                <h3
                  className="
                    mt-5
                    sm:mt-7
                    text-2xl
                    sm:text-3xl
                    font-bold
                  "
                >
                  Admissions 2026
                </h3>

                <p
                  className="
                    mt-3
                    sm:mt-4
                    text-sm
                    sm:text-lg
                    leading-6
                    sm:leading-7
                    max-w-md
                    mx-auto
                  "
                >
                  Secure your seat today and begin your preparation with
                  Pakistan's experienced faculty.
                </p>

                {/* Stats */}
                <div
                  className="
                    mt-7
                    sm:mt-10
                    grid
                    grid-cols-2
                    gap-y-7
                    gap-x-4
                    sm:gap-8
                  "
                >

                  <div>
                    <h4 className="text-2xl sm:text-3xl font-bold">
                      1000+
                    </h4>
                    <p className="mt-1 text-sm sm:text-base">
                      Students
                    </p>
                  </div>

                  <div>
                    <h4 className="text-2xl sm:text-3xl font-bold">
                      15+
                    </h4>
                    <p className="mt-1 text-sm sm:text-base">
                      Programs
                    </p>
                  </div>

                  <div>
                    <h4 className="text-2xl sm:text-3xl font-bold">
                      50+
                    </h4>
                    <p className="mt-1 text-sm sm:text-base">
                      Teachers
                    </p>
                  </div>

                  <div>
                    <h4 className="text-2xl sm:text-3xl font-bold">
                      95%
                    </h4>
                    <p className="mt-1 text-sm sm:text-base">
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
