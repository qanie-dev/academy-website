"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  GraduationCap,
  Target,
  Eye,
  HeartHandshake,
  Award,
  Users,
  BookOpen,
} from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To provide outstanding entry test preparation that helps every student achieve admission to their dream university.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To become Pakistan's leading academy for MDCAT, ECAT and university entry test preparation.",
  },
  {
    icon: HeartHandshake,
    title: "Our Values",
    description:
      "Integrity, Excellence, Innovation, Discipline and Student Success guide everything we do.",
  },
];

const achievements = [
  {
    icon: Users,
    number: "2500+",
    title: "Students Trained",
  },
  {
    icon: GraduationCap,
    number: "95%",
    title: "Success Rate",
  },
  {
    icon: BookOpen,
    number: "12+",
    title: "Years Experience",
  },
  {
    icon: Award,
    number: "150+",
    title: "Top Achievers",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-white">

      {/* HERO */}

      <section className="relative h-[50vh]">

        

        <div className="absolute inset-0 bg-[#082B5C]/95" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex items-center">

          <div>

            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[#D4A017] font-semibold"
            >
              <ArrowLeft size={18} />
              Back to Home
            </Link>

            <p className="uppercase tracking-[3px] text-[#D4A017] font-semibold mt-8">
              About Nexora Academy
            </p>

            <h1 className="mt-4 text-5xl lg:text-4xl font-serif font-bold text-white">
              Empowering Students
              <br />
              <span className="text-[#D4A017]">
                To Achieve Excellence
              </span>
            </h1>

          </div>

        </div>

      </section>

      {/* STORY */}

      <section className="py-24 bg-white lg:pl-4">

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

          <div>

            <Image
              src="/images/about.webp"
              alt="Students"
              width={500}
              height={1200}
              className="rounded-[30px] object-cover shadow-xl"
            />

          </div>

          <div>

            <p className="uppercase tracking-[3px] text-[#D4A017] font-semibold">
              Our Story
            </p>

            <h2 className="mt-4 text-5xl font-serif font-bold text-[#082B5C]">

              Building Future
              <span className="block text-[#D4A017]">
                Leaders
              </span>

            </h2>

            <p className="mt-8 text-gray-600 leading-8">

              Nexora Academy was founded with one vision:
              to provide students with quality education
              and outstanding preparation for competitive
              entry examinations.

            </p>

            <p className="mt-6 text-gray-600 leading-8">

              Through experienced teachers, modern teaching
              methods, and continuous assessments, we help
              students secure admission to Pakistan's top
              medical, engineering and technology universities.

            </p>

          </div>

        </div>

      </section>

      {/* MISSION */}

      <section className="py-24 bg-[#F8FAFC]">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <p className="uppercase tracking-[3px] text-[#D4A017] font-semibold">

              What We Believe

            </p>

            <h2 className="mt-4 text-5xl font-serif font-bold text-[#082B5C]">

              Mission, Vision & Values

            </h2>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {values.map((item) => {

              const Icon = item.icon;

              return (

                <div
                  key={item.title}
                  className="bg-white rounded-3xl shadow-lg p-8"
                >

                  <div className="w-16 h-16 rounded-2xl bg-[#082B5C] flex items-center justify-center">

                    <Icon
                      size={30}
                      className="text-[#D4A017]"
                    />

                  </div>

                  <h3 className="mt-6 text-2xl font-bold text-[#082B5C]">

                    {item.title}

                  </h3>

                  <p className="mt-4 text-gray-600 leading-8">

                    {item.description}

                  </p>

                </div>

              );

            })}

          </div>

        </div>

      </section>

      {/* ACHIEVEMENTS */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {achievements.map((item) => {

              const Icon = item.icon;

              return (

                <div
                  key={item.title}
                  className="text-center rounded-3xl bg-[#F8FAFC] p-10 shadow-md"
                >

                  <Icon
                    size={40}
                    className="mx-auto text-[#D4A017]"
                  />

                  <h3 className="mt-6 text-5xl font-bold text-[#082B5C]">

                    {item.number}

                  </h3>

                  <p className="mt-3 text-gray-600">

                    {item.title}

                  </p>

                </div>

              );

            })}

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="py-24 bg-[#082B5C]">

        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-5xl font-serif font-bold text-white">

            Start Your Success Journey

          </h2>

          <p className="mt-6 text-gray-300 text-lg leading-8">

            Join thousands of students who have achieved
            their dream university with Nexora Academy.

          </p>

          <div className="flex justify-center gap-6 mt-10">

            <Link
              href="/programs"
              className="bg-[#D4A017] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#bf8f14] transition"
            >
              Explore Programs
            </Link>

            <Link
              href="/enquire"
              className="border border-white text-white px-8 py-4 rounded-xl hover:bg-white hover:text-[#082B5C] transition"
            >
              Enquire Now
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}