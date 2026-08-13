
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  ArrowRight,
} from "lucide-react";

interface NewsEvent {
  id: number;
  title: string;
  description: string;
  image: string;
  date: string;
}

export default function NewsEvents() {
  const [events, setEvents] = useState<NewsEvent[]>([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    async function loadEvents() {
      try {
        const res = await fetch("/api/news-events");
        const data = await res.json();
        setEvents(data);
      } catch (error) {
        console.error("Failed to load news events:", error);
      }
    }

    loadEvents();
  }, []);

  if (events.length === 0) return null;

  const next = () => {
    setCurrent((prev) =>
      prev === events.length - 1 ? 0 : prev + 1
    );
  };

  const prev = () => {
    setCurrent((prev) =>
      prev === 0 ? events.length - 1 : prev - 1
    );
  };

  return (
    <section
      className="
        py-16
        sm:py-20
        bg-[#F7FAFC]
        overflow-hidden
      "
    >

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Header */}
        <div
          className="
            flex
            flex-col
            sm:flex-row
            justify-between
            items-start
            sm:items-center
            gap-6
            mb-9
            sm:mb-12
          "
        >

          <div>

            <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[#D4A017] font-semibold text-xs sm:text-sm mb-2 sm:mb-3">
              Latest Updates
            </p>

            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#082B5C]">
              News & Events
            </h2>

          </div>

          {/* Slider Controls */}
          <div className="flex gap-2 sm:gap-3">

            <button
              onClick={prev}
              aria-label="Previous news event"
              className="
                w-10
                h-10
                sm:w-12
                sm:h-12
                rounded-full
                bg-white
                shadow
                hover:bg-[#082B5C]
                hover:text-white
                transition
                flex
                items-center
                justify-center
              "
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={next}
              aria-label="Next news event"
              className="
                w-10
                h-10
                sm:w-12
                sm:h-12
                rounded-full
                bg-white
                shadow
                hover:bg-[#082B5C]
                hover:text-white
                transition
                flex
                items-center
                justify-center
              "
            >
              <ChevronRight size={20} />
            </button>

          </div>

        </div>

        {/* Event Card */}
        <div className="flex justify-center">

          <div
            className="
              bg-white
              rounded-2xl
              sm:rounded-3xl
              overflow-hidden
              shadow-xl
              max-w-4xl
              w-full
            "
          >

            <div className="grid grid-cols-1 lg:grid-cols-2">

              {/* Image */}
              <div
                className="
                  relative
                  h-[240px]
                  sm:h-[300px]
                  lg:h-[350px]
                "
              >

                <Image
                  src={events[current].image}
                  alt={events[current].title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />

              </div>

              {/* Content */}
              <div
                className="
                  p-6
                  sm:p-8
                  lg:p-10
                  flex
                  flex-col
                  justify-center
                "
              >

                {/* Date */}
                <div className="flex items-center gap-2 text-[#D4A017] mb-3 sm:mb-5">

                  <Calendar size={17} />

                  <span className="text-sm sm:text-base">
                    {events[current].date}
                  </span>

                </div>

                {/* Title */}
                <h3
                  className="
                    text-2xl
                    sm:text-3xl
                    font-bold
                    text-[#082B5C]
                    leading-tight
                  "
                >
                  {events[current].title}
                </h3>

                {/* Description */}
                <p
                  className="
                    mt-4
                    sm:mt-6
                    text-gray-600
                    text-sm
                    sm:text-base
                    leading-7
                    sm:leading-8
                  "
                >
                  {events[current].description}
                </p>

                {/* Read More */}
                <Link
                  href="/news-events"
                  className="
                    mt-6
                    sm:mt-8
                    inline-flex
                    items-center
                    gap-2
                    text-[#082B5C]
                    font-semibold
                    hover:text-[#D4A017]
                    transition
                    w-fit
                  "
                >
                  Read More

                  <ArrowRight
                    size={18}
                    className="text-[#D4A017]"
                  />

                </Link>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}