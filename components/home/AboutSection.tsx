
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  Target,
  Eye,
  HeartHandshake,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To provide a supportive learning environment that fosters curiosity, creativity, and excellence.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be a globally recognized institution inspiring students to achieve academic and personal success.",
  },
  {
    icon: HeartHandshake,
    title: "Our Values",
    description:
      "Integrity, Respect, Innovation, and Compassion guide everything we do.",
  },
];

export default function AboutSection() {
  const [about, setAbout] = useState({
    subtitle: "",
    title: "",
    description: "",
    buttonText: "",
    buttonLink: "",
    image: "",
  });

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const response = await fetch("/api/about");
        const data = await response.json();

        if (data) {
          setAbout(data);
        }
      } catch (error) {
        console.error("Failed to load about section:", error);
      }
    };

    fetchAbout();
  }, []);

  return (
    <section
      id="about"
      className="bg-white py-16 sm:py-20 lg:py-26 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* LEFT */}
          <div className="lg:pl-6">

            {/* Small Heading */}
            <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[#D4A017] font-semibold text-xs sm:text-sm mb-4 sm:mb-5">
              {about.subtitle}
            </p>

            {/* Heading */}
            <h2 className="font-serif font-bold text-[#082B5C] text-3xl sm:text-4xl lg:text-4xl leading-tight">
              {about.title}
            </h2>

            {/* Description */}
            <p className="mt-5 sm:mt-6 text-gray-600 text-base sm:text-lg leading-7 sm:leading-8 max-w-xl">
              {about.description}
            </p>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-5 lg:gap-8 mt-8">

              {features.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="group">

                    <div className="w-14 h-14 sm:w-15 sm:h-15 rounded-2xl border border-[#E6D29A] bg-white shadow-sm flex items-center justify-center transition duration-300 group-hover:bg-[#D4A017]">
                      <Icon
                        size={26}
                        className="text-[#D4A017] group-hover:text-white transition"
                      />
                    </div>

                    <h3 className="mt-3 text-lg sm:text-xl font-bold text-[#082B5C]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-gray-600 text-sm leading-6 sm:leading-7">
                      {item.description}
                    </p>

                  </div>
                );
              })}

            </div>

            {/* Button */}
            <Link
              href={about.buttonLink || "/about"}
              className="
                mt-7
                inline-flex
                w-full sm:w-auto
                justify-center
                bg-[#082B5C]
                hover:bg-[#061f45]
                transition-all
                duration-300
                text-white
                px-7 sm:px-8
                py-3.5 sm:py-4
                rounded-xl
                items-center
                gap-3
                font-semibold
                shadow-lg
              "
            >
              {about.buttonText || "Learn More"}

              <ArrowRight
                size={18}
                className="text-[#D4A017]"
              />
            </Link>

          </div>

          {/* RIGHT IMAGE */}
          <div className="relative flex justify-center lg:justify-end px-2 sm:px-4 lg:px-0">

            {/* Gold Background */}
            <div
              className="
                absolute
                w-[92%]
                h-[92%]
                rounded-[28px] sm:rounded-[40px]
                bg-[#D4A017]
                bottom-[-10px]
                right-[-4px] sm:right-0 lg:right-[-12px]
              "
            />

            {/* Image */}
            <div
              className="
                relative
                z-10
                overflow-hidden
                rounded-[28px] sm:rounded-[40px]
                shadow-2xl
                w-full
                max-w-[520px]
              "
            >
              <Image
                src={about.image || "/images/study.webp"}
                alt="Students"
                width={520}
                height={620}
                sizes="(max-width: 1024px) 100vw, 520px"
                className="
                  w-full
                  h-[380px]
                  sm:h-[450px]
                  lg:h-[520px]
                  object-cover
                  rounded-[28px] sm:rounded-[40px]
                "
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
