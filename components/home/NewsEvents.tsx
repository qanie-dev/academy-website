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
      const res = await fetch("/api/news-events");
      const data = await res.json();
      setEvents(data);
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
    <section className="py-20 bg-[#F7FAFC]">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-between items-center mb-12">

          <div>

            <p className="uppercase tracking-[3px] text-[#D4A017] font-semibold mb-3">
              Latest Updates
            </p>

            <h2 className="text-4xl font-serif font-bold text-[#082B5C]">
              News & Events
            </h2>

          </div>

          <div className="flex gap-3">

            <button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-white shadow hover:bg-[#082B5C] hover:text-white transition flex items-center justify-center"
            >
              <ChevronLeft />
            </button>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full bg-white shadow hover:bg-[#082B5C] hover:text-white transition flex items-center justify-center"
            >
              <ChevronRight />
            </button>

          </div>

        </div>

        <div className="flex justify-center">

          <div className="bg-white rounded-3xl overflow-hidden shadow-xl max-w-4xl w-full">

            <div className="grid lg:grid-cols-2">

              <div className="relative h-[350px]">

                <Image
                  src={events[current].image}
                  alt={events[current].title}
                  fill
                  className="object-cover"
                />

              </div>

              <div className="p-10 flex flex-col justify-center">

                <div className="flex items-center gap-2 text-[#D4A017] mb-5">

                  <Calendar size={18} />

                  <span>{events[current].date}</span>

                </div>

                <h3 className="text-3xl font-bold text-[#082B5C]">

                  {events[current].title}

                </h3>

                <p className="mt-6 text-gray-600 leading-8">

                  {events[current].description}

                </p>

                <Link
                  href="/news-events"
                  className="mt-8 inline-flex items-center gap-2 text-[#082B5C] font-semibold hover:text-[#D4A017]"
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