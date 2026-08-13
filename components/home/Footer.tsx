"use client";

import Image from "next/image";
import { FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import {
  ArrowRight,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#082B5C] text-white">

      <div className="max-w-6xl mx-auto px-4 py-10">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">

          {/* ================= Logo ================= */}

          <div>

            <div className="flex items-center gap-3">

              <Image
                src="/images/POSTER.webp"
                alt="Logo"
                width={50}
                height={50}
              />

              <div>

                <h2 className="text-1xl font-bold tracking-wide">
                  NEXORA
                </h2>

                <p className="text-sm tracking-[4px] text-gray-300">
                  ACADEMY
                </p>

              </div>

            </div>

            <p className="mt-5 text-gray-300 leading-7">

              Nexora Academy is committed to providing
              quality education and shaping the leaders
              of tomorrow.

            </p>

            {/* Social Icons */}

            <div className="flex gap-2 mt-8">

              <a
                href="#"
                className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#D4A017] hover:border-[#D4A017] transition-all duration-300"
              >
                <FaFacebookF size={18} />
              </a>


              <a
                href="#"
                className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#D4A017] hover:border-[#D4A017] transition-all duration-300"
              >
                <FaLinkedinIn size={18} />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#D4A017] hover:border-[#D4A017] transition-all duration-300"
              >
                <FaXTwitter size={18} />
              </a>

            </div>

          </div>

          {/* ================= Quick Links ================= */}

          <div>

            <h3 className="text-xl font-semibold text-white mb-5">

              Quick Links

            </h3>

            <ul className="space-y-3 text-gray-300">

              <li>
                <a href="#" className="hover:text-[#D4A017] hover:translate-x-1 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#D4A017] hover:translate-x-1 transition">
                  About Us
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#D4A017] hover:translate-x-1 transition">
                  Programs
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#D4A017] hover:translate-x-1 transition">
                  Teachers
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#D4A017] hover:translate-x-1 transition">
                  Gallery
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#D4A017] hover:translate-x-1 transition">
                  Contact
                </a>
              </li>

            </ul>

          </div>

          {/* ================= Programs ================= */}

          <div>

            <h3 className="text-xl font-semibold text-white mb-5">

              Programs

            </h3>

            <ul className="space-y-4 text-gray-300">

              <li>MDCAT</li>

              <li>ECAT</li>

              <li>Matric</li>

              <li>Intermediate</li>

            </ul>

          </div>

          {/* ================= Resources ================= */}

          <div>

            <h3 className="text-xl font-semibold text-white mb-5">

              Resources

            </h3>

            <ul className="space-y-4 text-gray-300">

              <li>Academic Calendar</li>

              <li>Admissions</li>

              <li>FAQs</li>

              <li>Privacy Policy</li>

            </ul>

          </div>

          {/* ================= Newsletter ================= */}

          <div>

            <h3 className="text-xl font-semibold text-white mb-5">

              Newsletter

            </h3>

            <p className="text-gray-300 leading-7">

              Stay updated with the latest news,
              announcements and events from
              Nexora Academy.

            </p>

            {/* Newsletter input */}

            <div className="mt-8 flex">

              <input
                type="email"
                placeholder="Enter your email"
                className="
                  flex-1
                  px-1
                  py-4
                  rounded-l-xl
                  text-gray-700
                  outline-none
                "
              />

              <button
                className="
                  bg-[#D4A017]
                  hover:bg-[#c08d14]
                  transition
                  px-6
                  rounded-r-xl
                  flex
                  items-center
                  justify-center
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

      {/* Bottom Bar */}

      <div className="border-t border-white/10">

        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-400 text-sm">

            © 2026 Nexora Academy. All Rights Reserved.

          </p>

          <p className="text-gray-400 text-sm">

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