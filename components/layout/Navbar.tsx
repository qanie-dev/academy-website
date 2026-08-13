
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Menu, X, ChevronDown } from "lucide-react";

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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
        threshold: 0.4,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Close mobile menu when screen becomes desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleMobileLinkClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-7">

        {/* Navbar */}
        <div className="bg-white rounded-2xl shadow-lg px-4 sm:px-6 lg:px-8 min-h-[72px] flex items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-3 shrink-0"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Image
              src="/images/POSTER.webp"
              alt="Nexora Academy Logo"
              width={45}
              height={45}
              className="w-10 h-10 sm:w-[45px] sm:h-[45px] object-contain"
            />

            <div>
              <h2 className="text-lg sm:text-2xl font-bold tracking-wide text-[#082B5C]">
                NEXORA
              </h2>

              <p className="text-[9px] sm:text-sm tracking-[2px] sm:tracking-[4px] text-gray-600">
                ACADEMY
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:block">
            <ul className="flex items-center gap-6 xl:gap-10">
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
                      <span className="absolute left-0 -bottom-3 h-[3px] w-full rounded-full bg-[#D4A017]" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop Enquire Button */}
          <Link
            href="/enquire"
            className="hidden lg:flex bg-[#082B5C] text-white px-5 xl:px-6 py-2.5 rounded-xl items-center gap-3 font-semibold hover:bg-[#061f43] transition shrink-0"
          >
            Enquire Now

            <ArrowRight
              size={18}
              className="text-[#D4A017]"
            />
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex items-center justify-center w-11 h-11 rounded-xl text-[#082B5C] hover:bg-gray-100 transition"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X size={27} />
            ) : (
              <Menu size={27} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 bg-white rounded-2xl shadow-xl overflow-hidden">

            <nav className="px-4 py-3">
              <ul className="flex flex-col">

                {links.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      onClick={() => handleMobileLinkClick(item.id)}
                      className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-[15px] font-medium transition
                      ${
                        activeSection === item.id
                          ? "bg-[#082B5C] text-white"
                          : "text-[#082B5C] hover:bg-gray-100"
                      }`}
                    >
                      <span>{item.name}</span>

                      {activeSection === item.id && (
                        <span className="w-2 h-2 rounded-full bg-[#D4A017]" />
                      )}
                    </Link>
                  </li>
                ))}

                {/* Mobile Enquire Button */}
                <li className="pt-2">
                  <Link
                    href="/enquire"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-3 w-full bg-[#082B5C] text-white px-5 py-3.5 rounded-xl font-semibold hover:bg-[#061f43] transition"
                  >
                    Enquire Now

                    <ArrowRight
                      size={18}
                      className="text-[#D4A017]"
                    />
                  </Link>
                </li>

              </ul>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
