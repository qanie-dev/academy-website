"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const links = [
  {
    name: "Home",
    href: "#home",
    id: "home",
  },
  {
    name: "About Us",
    href: "#about",
    id: "about",
  },
  {
    name: "Programs",
    href: "#programs",
    id: "programs",
  },
  {
    name: "Teachers",
    href: "#teachers",
    id: "teachers",
  },
  {
    name: "Gallery",
    href: "#gallery",
    id: "gallery",
  },
  {
    name: "Contact",
    href: "#contact",
    id: "contact",
  },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.55,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-7">
        <div className="bg-white rounded-2xl shadow-lg px-8 h-19 flex items-center justify-between">

          {/* Logo */}

          <Link href="/" className="flex items-center gap-3">

            <Image
              src="/images/POSTER.jfif"
              alt="Logo"
              width={45}
              height={45}
            />

            <div>

              <h2 className="text-2xl font-bold tracking-wide text-[#082B5C]">
                NEXORA
              </h2>

              <p className="text-sm tracking-[4px] text-gray-600">
                ACADEMY
              </p>

            </div>

          </Link>

          {/* Links */}

          <nav>

            <ul className="flex items-center gap-10">

              {links.map((item) => (
                <li key={item.name}>

                  <Link
                    href={item.href}
                    className={`relative text-[15px] font-medium transition-all duration-300 hover:text-[#D4A017]
                    ${
                      activeSection === item.id
                        ? "text-[#D4A017]"
                        : "text-[#082B5C]"
                    }`}
                  >
                    {item.name}

                    {activeSection === item.id && (
                      <span className="absolute left-0 -bottom-3 h-[3px] w-full rounded-full bg-[#D4A017] transition-all duration-300"></span>
                    )}

                  </Link>

                </li>
              ))}

            </ul>

          </nav>

          {/* Button */}

          <Link
  href="/enquire"
  className="bg-[#082B5C] text-white px-6 py-2.5 rounded-xl flex items-center gap-3 font-semibold hover:bg-[#061f43] transition"
>

  Enquire Now

  <ArrowRight
    size={18}
    className="text-[#D4A017]"
  />

</Link>

        </div>
      </div>
    </header>
  );
}