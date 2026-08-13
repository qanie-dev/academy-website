
"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

interface GalleryImage {
  id: number;
  image: string;
  alt: string;
  order: number;
}

export default function GallerySection() {
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);

  useEffect(() => {
    async function loadGallery() {
      try {
        const res = await fetch("/api/gallery");
        const data = await res.json();
        setGalleryImages(data);
      } catch (error) {
        console.error("Failed to load gallery:", error);
      }
    }

    loadGallery();
  }, []);

  return (
    <section
      id="gallery"
      className="bg-[#F7FAFC] py-16 sm:py-20 lg:py-18 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-7 sm:gap-8 mb-10 sm:mb-14 lg:pl-6">

          <div>

            {/* Small Heading */}
            <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[#D4A017] text-xs sm:text-sm font-semibold mb-3 sm:mb-4">
              Gallery
            </p>

            {/* Main Heading */}
            <h2 className="font-serif font-bold leading-tight">

              <span className="block text-[#082B5C] text-3xl sm:text-4xl">
                Moments That
              </span>

              <span className="block text-[#D4A017] text-3xl sm:text-4xl mt-1 sm:mt-2">
                Inspire Learning
              </span>

            </h2>

          </div>

          {/* View Gallery Button */}
          <Link
            href="/gallery"
            className="
              bg-[#082B5C]
              hover:bg-[#061f45]
              transition
              text-white
              px-5 sm:px-6
              py-3
              rounded-xl
              flex
              items-center
              justify-center
              gap-3
              font-semibold
              w-full sm:w-auto
            "
          >
            View Gallery

            <ArrowRight
              size={18}
              className="text-[#D4A017] shrink-0"
            />
          </Link>

        </div>

        {/* Gallery Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">

          {galleryImages.map((item) => (

            <div
              key={item.id}
              className="
                relative
                h-[300px]
                sm:h-[320px]
                lg:h-[340px]
                rounded-2xl
                sm:rounded-3xl
                overflow-hidden
                shadow-lg
                border
                border-gray-100
                group
              "
            >

              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="
                  object-cover
                  transition-transform
                  duration-500
                  lg:group-hover:scale-105
                "
              />

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}
