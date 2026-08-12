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
      const res = await fetch("/api/gallery");
      const data = await res.json();
      setGalleryImages(data);
    }

    loadGallery();
  }, []);

  return (
    <section 
      id="gallery"
      className="bg-[#F7FAFC] py-20 lg:py-18"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-14 lg:pl-6">
          <div>
            <p className="uppercase tracking-[3px] text-[#D4A017] text-sm font-semibold mb-4">
              Gallery
            </p>
            <h2 className="font-serif font-bold leading-tight">
              <span className="block text-[#082B5C] text-4xl lg:text-4xl">
                Moments That
              </span>
              <span className="block text-[#D4A017] text-4xl lg:text-4xl mt-2">
                Inspire Learning
              </span>
            </h2>
          </div>

          <Link
            href="/gallery"
            className="bg-[#082B5C] hover:bg-[#061f45] transition text-white px-6 py-3 rounded-xl flex items-center gap-3 font-semibold"
          >
            View Gallery
            <ArrowRight
              size={18}
              className="text-[#D4A017]"
            />
          </Link>
        </div>

        {/* Gallery Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((item) => (
            <div
              key={item.id}
              className="
                relative
                h-[340px]
                rounded-3xl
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
                className="
                  object-cover
                  transition-transform
                  duration-500
                  group-hover:scale-105
                "
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}