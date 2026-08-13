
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
    <main className="bg-white overflow-hidden">

      {/* ================= HERO ================= */}
      <section
        className="
          relative
          min-h-[430px]
          sm:min-h-[480px]
          lg:h-[50vh]
        "
      >

        {/* Background */}
        <div className="absolute inset-0 bg-[#082B5C]" />

        {/* Content */}
        <div
          className="
            relative
            z-10
            max-w-7xl
            mx-auto
            px-5
            sm:px-6
            lg:px-8
            min-h-[430px]
            sm:min-h-[480px]
            lg:h-full
            flex
            items-center
          "
        >

          <div className="w-full">

            {/* Back */}
            <Link
              href="/"
              className="
                inline-flex
                items-center
                gap-2
                text-[#D4A017]
                font-semibold
                text-sm
                sm:text-base
                hover:text-white
                transition
              "
            >
              <ArrowLeft size={18} />
              Back to Home
            </Link>

            {/* Subtitle */}
            <p
              className="
                uppercase
                tracking-[2px]
                sm:tracking-[3px]
                text-[#D4A017]
                font-semibold
                text-xs
                sm:text-sm
                mt-7
                sm:mt-8
              "
            >
              About Nexora Academy
            </p>

            {/* Heading */}
            <h1
              className="
                mt-4
                text-4xl
                sm:text-5xl
                lg:text-6xl
                font-serif
                font-bold
                text-white
                leading-tight
                max-w-4xl
              "
            >
              Empowering Students

              <br />

              <span className="text-[#D4A017]">
                To Achieve Excellence
              </span>
            </h1>

          </div>

        </div>

      </section>

      {/* ================= STORY ================= */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">

        <div
          className="
            max-w-7xl
            mx-auto
            px-5
            sm:px-6
            lg:px-8
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-10
            sm:gap-14
            lg:gap-16
            items-center
          "
        >

          {/* Image */}
          <div className="flex justify-center">

            <Image
              src="/images/about.webp"
              alt="Students at Nexora Academy"
              width={500}
              height={600}
              className="
                rounded-2xl
                sm:rounded-[30px]
                object-cover
                shadow-xl
                w-full
                max-w-[500px]
                h-[380px]
                sm:h-[500px]
                lg:h-[600px]
              "
            />

          </div>

          {/* Content */}
          <div>

            <p
              className="
                uppercase
                tracking-[2px]
                sm:tracking-[3px]
                text-[#D4A017]
                font-semibold
                text-xs
                sm:text-sm
              "
            >
              Our Story
            </p>

            <h2
              className="
                mt-3
                sm:mt-4
                text-4xl
                sm:text-5xl
                font-serif
                font-bold
                text-[#082B5C]
                leading-tight
              "
            >
              Building Future

              <span className="block text-[#D4A017]">
                Leaders
              </span>
            </h2>

            <p
              className="
                mt-6
                sm:mt-8
                text-gray-600
                text-sm
                sm:text-base
                leading-7
                sm:leading-8
              "
            >
              Nexora Academy was founded with one vision:
              to provide students with quality education
              and outstanding preparation for competitive
              entry examinations.
            </p>

            <p
              className="
                mt-5
                sm:mt-6
                text-gray-600
                text-sm
                sm:text-base
                leading-7
                sm:leading-8
              "
            >
              Through experienced teachers, modern teaching
              methods, and continuous assessments, we help
              students secure admission to Pakistan's top
              medical, engineering and technology universities.
            </p>

          </div>

        </div>

      </section>

      {/* ================= MISSION ================= */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]">

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

          {/* Heading */}
          <div className="text-center mb-10 sm:mb-14 lg:mb-16">

            <p
              className="
                uppercase
                tracking-[2px]
                sm:tracking-[3px]
                text-[#D4A017]
                font-semibold
                text-xs
                sm:text-sm
              "
            >
              What We Believe
            </p>

            <h2
              className="
                mt-3
                sm:mt-4
                text-3xl
                sm:text-4xl
                lg:text-5xl
                font-serif
                font-bold
                text-[#082B5C]
                leading-tight
              "
            >
              Mission, Vision & Values
            </h2>

          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">

            {values.map((item) => {

              const Icon = item.icon;

              return (

                <div
                  key={item.title}
                  className="
                    bg-white
                    rounded-2xl
                    sm:rounded-3xl
                    shadow-lg
                    p-6
                    sm:p-8
                    hover:-translate-y-1
                    transition
                  "
                >

                  <div
                    className="
                      w-14
                      h-14
                      sm:w-16
                      sm:h-16
                      rounded-2xl
                      bg-[#082B5C]
                      flex
                      items-center
                      justify-center
                    "
                  >

                    <Icon
                      size={28}
                      className="text-[#D4A017]"
                    />

                  </div>

                  <h3
                    className="
                      mt-5
                      sm:mt-6
                      text-xl
                      sm:text-2xl
                      font-bold
                      text-[#082B5C]
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                      mt-3
                      sm:mt-4
                      text-gray-600
                      text-sm
                      sm:text-base
                      leading-7
                      sm:leading-8
                    "
                  >
                    {item.description}
                  </p>

                </div>

              );

            })}

          </div>

        </div>

      </section>

      {/* ================= ACHIEVEMENTS ================= */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">

            {achievements.map((item) => {

              const Icon = item.icon;

              return (

                <div
                  key={item.title}
                  className="
                    text-center
                    rounded-2xl
                    sm:rounded-3xl
                    bg-[#F8FAFC]
                    p-5
                    sm:p-8
                    lg:p-10
                    shadow-md
                  "
                >

                  <Icon
                    size={32}
                    className="mx-auto text-[#D4A017] sm:w-10 sm:h-10"
                  />

                  <h3
                    className="
                      mt-4
                      sm:mt-6
                      text-3xl
                      sm:text-4xl
                      lg:text-5xl
                      font-bold
                      text-[#082B5C]
                    "
                  >
                    {item.number}
                  </h3>

                  <p
                    className="
                      mt-2
                      sm:mt-3
                      text-gray-600
                      text-xs
                      sm:text-sm
                      lg:text-base
                    "
                  >
                    {item.title}
                  </p>

                </div>

              );

            })}

          </div>

        </div>

      </section>

      {/* ================= CTA ================= */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#082B5C]">

        <div
          className="
            max-w-4xl
            mx-auto
            px-5
            sm:px-6
            text-center
          "
        >

          <h2
            className="
              text-3xl
              sm:text-4xl
              lg:text-5xl
              font-serif
              font-bold
              text-white
              leading-tight
            "
          >
            Start Your Success Journey
          </h2>

          <p
            className="
              mt-5
              sm:mt-6
              text-gray-300
              text-sm
              sm:text-lg
              leading-7
              sm:leading-8
              max-w-2xl
              mx-auto
            "
          >
            Join thousands of students who have achieved
            their dream university with Nexora Academy.
          </p>

          {/* Buttons */}
          <div
            className="
              flex
              flex-col
              sm:flex-row
              justify-center
              gap-3
              sm:gap-5
              mt-8
              sm:mt-10
            "
          >

            <Link
              href="/programs"
              className="
                bg-[#D4A017]
                text-white
                px-7
                sm:px-8
                py-3.5
                sm:py-4
                rounded-xl
                font-semibold
                hover:bg-[#bf8f14]
                transition
                w-full
                sm:w-auto
              "
            >
              Explore Programs
            </Link>

            <Link
              href="/enquire"
              className="
                border
                border-white
                text-white
                px-7
                sm:px-8
                py-3.5
                sm:py-4
                rounded-xl
                hover:bg-white
                hover:text-[#082B5C]
                transition
                w-full
                sm:w-auto
              "
            >
              Enquire Now
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}
