"use client";

import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
} from "lucide-react";

export default function ContactCTA() {
  return (
    <section 
    id="contact"
    className="relative bg-[#FFFBF5] overflow-hidden">

      {/* Decorative Circle */}

      <div className="absolute -top-36 -right-24 w-[420px] h-[420px] rounded-full border border-[#E8D7AA] opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid lg:grid-cols-[1.2fr_2fr_auto] gap-10 items-center">

          {/* Left Heading */}

          <div>

            <p className="uppercase tracking-[3px] text-[#D4A017] text-sm font-semibold mb-4 lg:pl-2">

              Get In Touch

            </p>

            <h2 className="font-serif font-bold leading-tight">

              <span className="block text-[#082B5C] text-3xl">

                We'd Love To

              </span>

              <span className="block text-[#D4A017] text-3xl mt-1">

                Hear From You!

              </span>

            </h2>

          </div>

          {/* Contact Info */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

            {/* Phone */}

            <div className="flex items-start gap-4">

              <div className="w-14 h-14 rounded-xl border border-gray-300 bg-white flex items-center justify-center shadow-sm">

                <Phone
                  size={24}
                  className="text-[#082B5C]"
                />

              </div>

              <div>

                <p className="font-semibold text-[#082B5C]">

                  +92 300 1234567

                </p>

                <p className="text-gray-500 text-sm mt-1">

                  Call Anytime

                </p>

              </div>

            </div>

            {/* Email */}

            <div className="flex items-start gap-4">

              <div className="w-14 h-14 rounded-xl border border-gray-300 bg-white flex items-center justify-center shadow-sm">

                <Mail
                  size={24}
                  className="text-[#082B5C]"
                />

              </div>

              <div>

                <p className="font-semibold text-[#082B5C]">

                  info@nexoraacademy.com

                </p>

                <p className="text-gray-500 text-sm mt-1">

                  Email Us

                </p>

              </div>

            </div>

            {/* Address */}

            <div className="flex items-start gap-4">

              <div className="w-14 h-14 rounded-xl border border-gray-300 bg-white flex items-center justify-center shadow-sm">

                <MapPin
                  size={24}
                  className="text-[#082B5C]"
                />

              </div>

              <div>

                <p className="font-semibold text-[#082B5C]">

                  123 Academy Road

                </p>

                <p className="text-gray-500 text-sm mt-1">

                  Lahore, Pakistan

                </p>

              </div>

            </div>

          </div>

          {/* Button */}

          <Link
  href="/send-message"
  className="bg-[#082B5C] hover:bg-[#061f45] transition text-white px-6 py-3 rounded-xl flex items-center gap-3 font-semibold"
>
  Send Message

  <ArrowRight
    size={18}
    className="text-[#D4A017]"
  />
</Link>

        </div>

      </div>

    </section>
  );
}