
"use client";

import Image from "next/image";
import { FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#082B5C] text-white overflow-hidden">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-16">

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-5
            gap-10
            sm:gap-12
            lg:gap-8
          "
        >

          {/* ================= LOGO / ABOUT ================= */}
          <div className="sm:col-span-2 lg:col-span-1">

            <div className="flex items-center gap-3">

              <Image
                src="/images/POSTER.webp"
                alt="Nexora Academy Logo"
                width={50}
                height={50}
                className="w-12 h-12 sm:w-[50px] sm:h-[50px] object-contain"
              />

              <div>

                <h2 className="text-xl font-bold tracking-wide">
                  NEXORA
                </h2>

                <p className="text-xs sm:text-sm tracking-[4px] text-gray-300">
                  ACADEMY
                </p>

              </div>

            </div>

            <p className="mt-5 text-gray-300 leading-7 text-sm sm:text-base max-w-sm">

              Nexora Academy is committed to providing
              quality education and shaping the leaders
              of tomorrow.

            </p>

            {/* Social Icons */}
            <div className="flex gap-3 mt-7">

              <a
                href="#"
                aria-label="Facebook"
                className="
                  w-10
                  h-10
                  sm:w-11
                  sm:h-11
                  rounded-full
                  border
                  border-white/20
                  flex
                  items-center
                  justify-center
                  hover:bg-[#D4A017]
                  hover:border-[#D4A017]
                  transition-all
                  duration-300
                "
              >
                <FaFacebookF size={17} />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="
                  w-10
                  h-10
                  sm:w-11
                  sm:h-11
                  rounded-full
                  border
                  border-white/20
                  flex
                  items-center
                  justify-center
                  hover:bg-[#D4A017]
                  hover:border-[#D4A017]
                  transition-all
                  duration-300
                "
              >
                <FaLinkedinIn size={17} />
              </a>

              <a
                href="#"
                aria-label="X"
                className="
                  w-10
                  h-10
                  sm:w-11
                  sm:h-11
                  rounded-full
                  border
                  border-white/20
                  flex
                  items-center
                  justify-center
                  hover:bg-[#D4A017]
                  hover:border-[#D4A017]
                  transition-all
                  duration-300
                "
              >
                <FaXTwitter size={17} />
              </a>

            </div>

          </div>

          {/* ================= QUICK LINKS ================= */}
          <div>

            <h3 className="text-lg sm:text-xl font-semibold text-white mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-300 text-sm sm:text-base">

              <li>
                <a
                  href="#home"
                  className="hover:text-[#D4A017] hover:translate-x-1 transition inline-block"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  className="hover:text-[#D4A017] hover:translate-x-1 transition inline-block"
                >
                  About Us
                </a>
              </li>

              <li>
                <a
                  href="#programs"
                  className="hover:text-[#D4A017] hover:translate-x-1 transition inline-block"
                >
                  Programs
                </a>
              </li>

              <li>
                <a
                  href="#teachers"
                  className="hover:text-[#D4A017] hover:translate-x-1 transition inline-block"
                >
                  Teachers
                </a>
              </li>

              <li>
                <a
                  href="#gallery"
                  className="hover:text-[#D4A017] hover:translate-x-1 transition inline-block"
                >
                  Gallery
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="hover:text-[#D4A017] hover:translate-x-1 transition inline-block"
                >
                  Contact
                </a>
              </li>

            </ul>

          </div>

          {/* ================= PROGRAMS ================= */}
          <div>

            <h3 className="text-lg sm:text-xl font-semibold text-white mb-5">
              Programs
            </h3>

            <ul className="space-y-3 sm:space-y-4 text-gray-300 text-sm sm:text-base">

              <li>MDCAT</li>
              <li>ECAT</li>
              <li>Matric</li>
              <li>Intermediate</li>

            </ul>

          </div>

          {/* ================= RESOURCES ================= */}
          <div>

            <h3 className="text-lg sm:text-xl font-semibold text-white mb-5">
              Resources
            </h3>

            <ul className="space-y-3 sm:space-y-4 text-gray-300 text-sm sm:text-base">

              <li>Academic Calendar</li>
              <li>Admissions</li>
              <li>FAQs</li>
              <li>Privacy Policy</li>

            </ul>

          </div>

          {/* ================= NEWSLETTER ================= */}
          <div className="sm:col-span-2 lg:col-span-1">

            <h3 className="text-lg sm:text-xl font-semibold text-white mb-5">
              Newsletter
            </h3>

            <p className="text-gray-300 leading-7 text-sm sm:text-base max-w-md">

              Stay updated with the latest news,
              announcements and events from
              Nexora Academy.

            </p>

            {/* Newsletter Input */}
            <div
              className="
                mt-6
                sm:mt-8
                flex
                w-full
                max-w-md
                overflow-hidden
                rounded-xl
              "
            >

              <input
                type="email"
                placeholder="Enter your email"
                className="
                  min-w-0
                  flex-1
                  px-4
                  py-3.5
                  sm:py-4
                  text-gray-700
                  bg-white
                  outline-none
                  text-sm
                "
              />

              <button
                aria-label="Subscribe"
                className="
                  bg-[#D4A017]
                  hover:bg-[#c08d14]
                  transition
                  px-5
                  sm:px-6
                  flex
                  items-center
                  justify-center
                  shrink-0
                "
              >
                <ArrowRight
                  className="text-white"
                  size={20}
                />
              </button>

            </div>

          </div>

        </div>

      </div>

      {/* ================= BOTTOM BAR ================= */}
      <div className="border-t border-white/10">

        <div
          className="
            max-w-7xl
            mx-auto
            px-5
            sm:px-6
            lg:px-8
            py-5
            sm:py-6
            flex
            flex-col
            md:flex-row
            justify-between
            items-center
            text-center
            md:text-left
            gap-3
          "
        >

          <p className="text-gray-400 text-xs sm:text-sm">
            © 2026 Nexora Academy. All Rights Reserved.
          </p>

          <p className="text-gray-400 text-xs sm:text-sm">

            Designed with

            <span className="text-red-500 mx-1">
              ❤
            </span>

            for Education

          </p>

        </div>

      </div>

    </footer>
  );
}
