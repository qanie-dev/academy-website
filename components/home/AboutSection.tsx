"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Target, Eye, HeartHandshake, ArrowRight } from "lucide-react";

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
      const response = await fetch("/api/about");
      const data = await response.json();

      if (data) {
        setAbout(data);
      }
    };

    fetchAbout();
  }, []);

  return (
    <section 
      id="about"
      className="bg-white py-24 lg:py-26 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* LEFT */}
          <div className="lg:pl-6">
            {/* Small Heading */}
            <p className="uppercase tracking-[3px] text-[#D4A017] font-semibold text-sm mb-5">
              {about.subtitle}
            </p>

            {/* Heading */}
            <h2 className="font-serif font-bold text-[#082B5C] text-4xl leading-tight">
              {about.title}
            </h2>

            {/* Description */}
            <p className="mt-6 text-gray-600 text-lg leading-8 max-w-xl">
              {about.description}
            </p>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-5">
              {features.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="group">
                    <div className="w-15 h-15 rounded-2xl border border-[#E6D29A] bg-white shadow-sm flex items-center justify-center transition duration-300 group-hover:bg-[#D4A017]">
                      <Icon
                        size={28}
                        className="text-[#D4A017] group-hover:text-white transition"
                      />
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-[#082B5C]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-gray-600 text-sm leading-7">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Button */}
            <Link
              href={about.buttonLink || "/about"}
              className="mt-7 inline-flex bg-[#082B5C] hover:bg-[#061f45] transition-all duration-300 text-white px-8 py-4 rounded-xl items-center gap-3 font-semibold shadow-lg"
            >
              {about.buttonText}
              <ArrowRight
                size={18}
                className="text-[#D4A017]"
              />
            </Link>
          </div>

          {/* RIGHT */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Gold Background */}
            <div className="absolute w-[92%] h-[95%] rounded-[40px] bg-[#D4A017] bottom-[-12px] right-[-12px]" />

            {/* Image */}
            <div className="relative z-10 overflow-hidden rounded-[40px] shadow-2xl w-full max-w-[520px]">
              <Image
                src={about.image || "/images/study.jfif"}
                alt="Students"
                width={520}
                height={620}
                className="w-full h-[520px] object-cover rounded-[40px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}