import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import {
  ArrowLeft,
  Camera,
  ArrowRight,
  Images,
  Users,
  Building2,
  Sparkles,
} from "lucide-react";

export default async function GalleryPage() {
  // Fetch gallery items from PostgreSQL
  const galleryItems = await prisma.gallery.findMany({
    orderBy: {
      id: "asc",
    },
  });

  return (
    <main className="bg-[#F8FAFC] min-h-screen">

      {/* Hero */}
      <section className="bg-[#082B5C] py-10">
        <div className="max-w-7xl mx-auto px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#D4A017] hover:text-white transition"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <p className="uppercase tracking-[2px] text-[#D4A017] mt-6 font-semibold">
            Gallery
          </p>

          <h1 className="mt-4 text-4xl font-serif font-bold text-white">
            Moments at Nexora Academy
          </h1>

          <p className="mt-6 text-gray-300 max-w-2xl leading-8">
            Explore our classrooms, events, seminars, student
            activities, laboratories and memorable achievements.
          </p>
        </div>
      </section>

      {/* Why Choose Our Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="rounded-3xl bg-[#F8FAFC] p-8 shadow-md hover:shadow-lg transition-shadow">
              <Camera className="text-[#D4A017]" size={42} />
              <h3 className="mt-5 text-2xl font-bold text-[#082B5C]">
                Modern Facilities
              </h3>
              <p className="mt-2 text-gray-500 text-sm">
                State-of-the-art classrooms and labs
              </p>
            </div>

            <div className="rounded-3xl bg-[#F8FAFC] p-8 shadow-md hover:shadow-lg transition-shadow">
              <Users className="text-[#D4A017]" size={42} />
              <h3 className="mt-5 text-2xl font-bold text-[#082B5C]">
                Student Activities
              </h3>
              <p className="mt-2 text-gray-500 text-sm">
                Engaging events and extracurriculars
              </p>
            </div>

            <div className="rounded-3xl bg-[#F8FAFC] p-8 shadow-md hover:shadow-lg transition-shadow">
              <Building2 className="text-[#D4A017]" size={42} />
              <h3 className="mt-5 text-2xl font-bold text-[#082B5C]">
                Campus Life
              </h3>
              <p className="mt-2 text-gray-500 text-sm">
                Vibrant learning environment
              </p>
            </div>

            <div className="rounded-3xl bg-[#F8FAFC] p-8 shadow-md hover:shadow-lg transition-shadow">
              <Sparkles className="text-[#D4A017]" size={42} />
              <h3 className="mt-5 text-2xl font-bold text-[#082B5C]">
                Achievements
              </h3>
              <p className="mt-2 text-gray-500 text-sm">
                Celebrating student success stories
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* First Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryItems.slice(0, 4).map((item: any) => (
              <div
                key={item.id}
                className="group rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title || `Gallery ${item.id}`}
                    fill
                    className="object-cover group-hover:scale-110 transition duration-500"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-[#082B5C]/0 group-hover:bg-[#082B5C]/35 transition-all duration-300 flex items-center justify-center">
                    <Camera
                      size={42}
                      className="text-white opacity-0 group-hover:opacity-100 transition duration-300"
                    />
                  </div>

                  {/* Title Overlay (if title exists) */}
                  {item.title && (
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#082B5C]/80 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-white font-semibold text-sm">
                        {item.title}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Second Row */}
          {galleryItems.length > 4 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
              {galleryItems.slice(4, 8).map((item: any) => (
                <div
                  key={item.id}
                  className="group rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="relative h-72 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title || `Gallery ${item.id}`}
                      fill
                      className="object-cover group-hover:scale-110 transition duration-500"
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-[#082B5C]/0 group-hover:bg-[#082B5C]/35 transition-all duration-300 flex items-center justify-center">
                      <Camera
                        size={42}
                        className="text-white opacity-0 group-hover:opacity-100 transition duration-300"
                      />
                    </div>

                    {/* Title Overlay (if title exists) */}
                    {item.title && (
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#082B5C]/80 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <p className="text-white font-semibold text-sm">
                          {item.title}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Third Row */}
          {galleryItems.length > 8 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
              {galleryItems.slice(8).map((item: any) => (
                <div
                  key={item.id}
                  className="group rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="relative h-72 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title || `Gallery ${item.id}`}
                      fill
                      className="object-cover group-hover:scale-110 transition duration-500"
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-[#082B5C]/0 group-hover:bg-[#082B5C]/35 transition-all duration-300 flex items-center justify-center">
                      <Camera
                        size={42}
                        className="text-white opacity-0 group-hover:opacity-100 transition duration-300"
                      />
                    </div>

                    {/* Title Overlay (if title exists) */}
                    {item.title && (
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#082B5C]/80 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <p className="text-white font-semibold text-sm">
                          {item.title}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Empty state */}
          {galleryItems.length === 0 && (
            <div className="text-center py-20">
              <div className="flex justify-center">
                <Images size={64} className="text-gray-300" />
              </div>
              <p className="mt-4 text-gray-500 text-lg">No gallery images available yet.</p>
              <p className="text-gray-400 text-sm mt-2">Check back soon for updates!</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#082B5C] py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif font-bold text-white">
            Become Part of Our Success Story
          </h2>

          <p className="mt-6 text-gray-300 text-lg leading-8">
            Join Nexora Academy and experience quality education,
            modern facilities and a supportive learning environment.
          </p>

          <div className="flex justify-center gap-5 mt-10 flex-wrap">
            <Link
              href="/enquire"
              className="bg-[#D4A017] hover:bg-[#bf8f14] transition text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-2"
            >
              Enquire Now
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/send-message"
              className="border border-white hover:bg-white hover:text-[#082B5C] transition text-white px-8 py-4 rounded-xl font-semibold"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}