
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
    <main className="bg-[#F8FAFC] min-h-screen overflow-x-hidden">

      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="bg-[#082B5C] py-8 sm:py-10 lg:py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#D4A017] hover:text-white transition font-medium"
          >
            <ArrowLeft size={18} />
            <span>Back to Home</span>
          </Link>

          <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[#D4A017] mt-7 sm:mt-8 font-semibold text-sm">
            Gallery
          </p>

          <h1 className="mt-3 sm:mt-4 text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white leading-tight">
            Moments at Nexora Academy
          </h1>

          <p className="mt-5 sm:mt-6 text-gray-300 max-w-2xl text-base sm:text-lg leading-7 sm:leading-8">
            Explore our classrooms, events, seminars, student activities,
            laboratories and memorable achievements.
          </p>

        </div>
      </section>


      {/* =========================================================
          WHY CHOOSE OUR GALLERY
      ========================================================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">

            {/* Modern Facilities */}
            <div
              className="
                rounded-3xl
                bg-[#F8FAFC]
                p-6
                sm:p-7
                lg:p-8
                shadow-md
                hover:shadow-lg
                transition-shadow
              "
            >
              <Camera
                className="text-[#D4A017]"
                size={40}
              />

              <h3 className="mt-5 text-xl sm:text-2xl font-bold text-[#082B5C]">
                Modern Facilities
              </h3>

              <p className="mt-2 text-gray-500 text-sm leading-6">
                State-of-the-art classrooms and labs
              </p>
            </div>


            {/* Student Activities */}
            <div
              className="
                rounded-3xl
                bg-[#F8FAFC]
                p-6
                sm:p-7
                lg:p-8
                shadow-md
                hover:shadow-lg
                transition-shadow
              "
            >
              <Users
                className="text-[#D4A017]"
                size={40}
              />

              <h3 className="mt-5 text-xl sm:text-2xl font-bold text-[#082B5C]">
                Student Activities
              </h3>

              <p className="mt-2 text-gray-500 text-sm leading-6">
                Engaging events and extracurriculars
              </p>
            </div>


            {/* Campus Life */}
            <div
              className="
                rounded-3xl
                bg-[#F8FAFC]
                p-6
                sm:p-7
                lg:p-8
                shadow-md
                hover:shadow-lg
                transition-shadow
              "
            >
              <Building2
                className="text-[#D4A017]"
                size={40}
              />

              <h3 className="mt-5 text-xl sm:text-2xl font-bold text-[#082B5C]">
                Campus Life
              </h3>

              <p className="mt-2 text-gray-500 text-sm leading-6">
                Vibrant learning environment
              </p>
            </div>


            {/* Achievements */}
            <div
              className="
                rounded-3xl
                bg-[#F8FAFC]
                p-6
                sm:p-7
                lg:p-8
                shadow-md
                hover:shadow-lg
                transition-shadow
              "
            >
              <Sparkles
                className="text-[#D4A017]"
                size={40}
              />

              <h3 className="mt-5 text-xl sm:text-2xl font-bold text-[#082B5C]">
                Achievements
              </h3>

              <p className="mt-2 text-gray-500 text-sm leading-6">
                Celebrating student success stories
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* =========================================================
          GALLERY
      ========================================================= */}
      <section className="py-14 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">

          {galleryItems.length > 0 ? (

            <div
              className="
                grid
                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-3
                xl:grid-cols-4
                gap-5
                sm:gap-6
              "
            >

              {galleryItems.map((item: any) => (

                <div
                  key={item.id}
                  className="
                    group
                    rounded-2xl
                    sm:rounded-3xl
                    overflow-hidden
                    shadow-lg
                    hover:shadow-2xl
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    sm:hover:-translate-y-2
                    bg-white
                  "
                >

                  {/* Image */}
                  <div
                    className="
                      relative
                      h-[260px]
                      sm:h-[300px]
                      lg:h-[320px]
                      overflow-hidden
                    "
                  >

                    <Image
                      src={item.image}
                      alt={item.title || `Gallery ${item.id}`}
                      fill
                      sizes="
                        (max-width: 640px) 100vw,
                        (max-width: 1024px) 50vw,
                        25vw
                      "
                      className="
                        object-cover
                        group-hover:scale-110
                        transition-transform
                        duration-500
                      "
                    />


                    {/* Hover Overlay */}
                    <div
                      className="
                        absolute
                        inset-0
                        bg-[#082B5C]/0
                        group-hover:bg-[#082B5C]/35
                        transition-all
                        duration-300
                        flex
                        items-center
                        justify-center
                      "
                    >

                      <Camera
                        size={38}
                        className="
                          text-white
                          opacity-0
                          group-hover:opacity-100
                          transition
                          duration-300
                        "
                      />

                    </div>


                    {/* Title Overlay */}
                    {item.title && (
                      <div
                        className="
                          absolute
                          bottom-0
                          left-0
                          right-0
                          bg-gradient-to-t
                          from-[#082B5C]/90
                          via-[#082B5C]/50
                          to-transparent
                          p-4
                          sm:p-5
                          translate-y-full
                          group-hover:translate-y-0
                          transition-transform
                          duration-300
                        "
                      >

                        <p className="text-white font-semibold text-sm sm:text-base">
                          {item.title}
                        </p>

                      </div>
                    )}

                  </div>

                </div>

              ))}

            </div>

          ) : (

            /* Empty State */
            <div className="text-center py-16 sm:py-20">

              <div className="flex justify-center">

                <Images
                  size={56}
                  className="text-gray-300 sm:w-16 sm:h-16"
                />

              </div>

              <p className="mt-4 text-gray-500 text-base sm:text-lg">
                No gallery images available yet.
              </p>

              <p className="text-gray-400 text-sm mt-2">
                Check back soon for updates!
              </p>

            </div>

          )}

        </div>
      </section>


      {/* =========================================================
          CTA
      ========================================================= */}
      <section className="bg-[#082B5C] py-14 sm:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 text-center">

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white leading-tight">
            Become Part of Our Success Story
          </h2>

          <p className="mt-5 sm:mt-6 text-gray-300 text-base sm:text-lg leading-7 sm:leading-8 max-w-2xl mx-auto">
            Join Nexora Academy and experience quality education,
            modern facilities and a supportive learning environment.
          </p>


          {/* Buttons */}
          <div
            className="
              flex
              flex-col
              sm:flex-row
              justify-center
              items-stretch
              sm:items-center
              gap-4
              sm:gap-5
              mt-8
              sm:mt-10
            "
          >

            <Link
              href="/enquire"
              className="
                bg-[#D4A017]
                hover:bg-[#bf8f14]
                transition
                text-white
                px-7
                sm:px-8
                py-3.5
                sm:py-4
                rounded-xl
                font-semibold
                flex
                items-center
                justify-center
                gap-2
              "
            >
              Enquire Now
              <ArrowRight size={18} />
            </Link>


            <Link
              href="/send-message"
              className="
                border
                border-white
                hover:bg-white
                hover:text-[#082B5C]
                transition
                text-white
                px-7
                sm:px-8
                py-3.5
                sm:py-4
                rounded-xl
                font-semibold
                flex
                items-center
                justify-center
              "
            >
              Contact Us
            </Link>

          </div>

        </div>
      </section>

    </main>
  );
}
