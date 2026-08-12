"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowRight, Phone, GraduationCap } from "lucide-react";

export default function Hero() {
  const [hero, setHero] = useState({
    title: "",
    subtitle: "",
    description: "",
    buttonText: "",
    buttonLink: "",
    image: "",
  });

  useEffect(() => {
    const fetchHero = async () => {
      const response = await fetch("/api/hero");
      const data = await response.json();

      if (data) {
        setHero(data);
      }
    };

    fetchHero();
  }, []);

  return (
    <section 
      id="home"
      className="relative h-[100svh] overflow-hidden"
    >
      {/* Background Image */}
      <Image
        src={hero.image || "/images/download (8).jfif"}
        alt="Academy"
        fill
        priority
        className="object-cover object-center"
      />

      {/* Dark Overlay - FIXED: pointer-events-none added */}
      <div className="absolute inset-0 bg-black/15 pointer-events-none"></div>

      {/* White Blur on Left - FIXED: pointer-events-none added */}
      <div className="absolute left-0 top-0 h-full w-full lg:w-[58%] pointer-events-none">
        <div
          className="
            h-full
            w-full
            bg-white/45
            backdrop-blur-md
            [mask-image:linear-gradient(to_right,black_70%,transparent)]
          "
        />
      </div>

      {/* Content */}
      <div className="relative z-25 max-w-6xl mx-auto h-full px-6">
        <div className="flex h-full items-center pt-28 lg:pt-15">
          <div className="max-w-2xl">
            {/* Subtitle */}
            <div className="flex items-center gap-8 mb-8">
              <span className="w-10 h-[2px] bg-[#D4A017]" />
              <p className="italic text-[#D4A017] text-2xl">
                {hero.subtitle}
              </p>
            </div>

            {/* Heading */}
            <h1 className="font-serif font-bold leading-tight text-4xl lg:text-5xl text-[#082B5C]">
              {hero.title}
            </h1>

            {/* Description */}
            <p className="mt-4 text-xl leading-9 text-gray-700 max-w-xl">
              {hero.description}
            </p>

            {/* Buttons - FIXED: proper href handling */}
            <div className="flex flex-wrap gap-3 mt-3">
              <Link
                href={hero.buttonLink && hero.buttonLink.trim() !== "" ? hero.buttonLink : "/programs"}
                className="bg-[#082B5C] hover:bg-[#061f45] transition text-white px-6 py-3 rounded-xl flex items-center gap-3 font-semibold"
              >
                {hero.buttonText || "Explore Programs"}
                <ArrowRight className="text-[#D4A017]" />
              </Link>

              <Link
                href="/send-message"
                className="bg-[#082B5C] hover:bg-[#061f45] transition text-white px-6 py-3 rounded-xl flex items-center gap-3 font-semibold"
              >
                Get in touch
                <ArrowRight className="text-[#D4A017]" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Card - FIXED: Repositioned for mobile */}
      <div className="absolute right-6 bottom-4 z-30 bg-white rounded-3xl shadow-2xl w-72 p-4 pointer-events-none">
        <div className="w-15 h-15 rounded-full bg-[#F8E5AE] flex items-center justify-center mx-auto">
          <GraduationCap
            className="text-[#D4A017]"
            size={36}
          />
        </div>
        <h3 className="mt-6 text-center text-3xl font-serif text-[#082B5C]">
          Excellence in
          <br />
          Education
        </h3>
        <p className="mt-4 text-center text-gray-500">
          Since
          <span className="text-[#D4A017] font-semibold">
            {" "}2010
          </span>
        </p>
      </div>
    </section>
  );  
}