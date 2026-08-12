"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import {
  Image as ImageIcon,
  Save,
  Type,
  Link as LinkIcon,
  FileText,
} from "lucide-react";

export default function HeroPage() {
  const [hero, setHero] = useState({
    title: "Learn Today, Lead Tomorrow.",
    subtitle: "Shaping Minds. Building Futures.",
    description:
      "At Nexora Academy, we empower students with quality education, strong values, and the skills to succeed in a changing world.",
    buttonText: "Explore Programs",
    buttonLink: "/programs",
    image: "/images/hero.jpg",
  });

  useEffect(() => {
    const fetchHero = async () => {
      const response = await fetch("/api/hero");
      const data = await response.json();

      if (data) {
        setHero(data);
      }
    };

    fetchHero();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setHero({
      ...hero,
      [e.target.name]: e.target.value,
    });
  };

  const saveHero = async () => {
    const response = await fetch("/api/hero", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(hero),
    });

    if (response.ok) {
      alert("Hero Updated Successfully");
    } else {
      alert("Something went wrong");
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-5xl">
        <h1 className="text-4xl font-bold text-[#082B5C]">
          Hero Section
        </h1>
        <p className="text-gray-500 mt-2">
          Update the homepage hero section.
        </p>

        <div className="mt-10 bg-white rounded-3xl shadow-xl p-8 space-y-7">
          {/* Subtitle */}
          <div>
            <label className="font-semibold text-[#082B5C] mb-2 block">
              Subtitle
            </label>
            <div className="relative">
              <Type
                className="absolute left-4 top-4 text-gray-400"
                size={20}
              />
              <input
                name="subtitle"
                value={hero.subtitle}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
              />
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="font-semibold text-[#082B5C] mb-2 block">
              Title
            </label>
            <div className="relative">
              <Type
                className="absolute left-4 top-4 text-gray-400"
                size={20}
              />
              <input
                name="title"
                value={hero.title}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="font-semibold text-[#082B5C] mb-2 block">
              Description
            </label>
            <div className="relative">
              <FileText
                className="absolute left-4 top-4 text-gray-400"
                size={20}
              />
              <textarea
                rows={5}
                name="description"
                value={hero.description}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 resize-none outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="font-semibold text-[#082B5C] mb-2 block">
                Button Text
              </label>
              <input
                name="buttonText"
                value={hero.buttonText}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
              />
            </div>
            <div>
              <label className="font-semibold text-[#082B5C] mb-2 block">
                Button Link
              </label>
              <div className="relative">
                <LinkIcon
                  className="absolute left-4 top-4 text-gray-400"
                  size={20}
                />
                <input
                  name="buttonLink"
                  value={hero.buttonLink}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
                />
              </div>
            </div>
          </div>

          {/* Image */}
          <div>
            <label className="font-semibold text-[#082B5C] mb-2 block">
              Hero Image Path
            </label>
            <div className="relative">
              <ImageIcon
                className="absolute left-4 top-4 text-gray-400"
                size={20}
              />
              <input
                name="image"
                value={hero.image}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
              />
            </div>
          </div>

          {/* Preview */}
          <div className="bg-[#F8FAFC] rounded-2xl p-6 border">
            <h3 className="text-2xl font-bold text-[#082B5C]">
              Live Preview
            </h3>
            <p className="text-[#D4A017] mt-4">
              {hero.subtitle}
            </p>
            <h2 className="text-4xl font-bold text-[#082B5C] mt-2">
              {hero.title}
            </h2>
            <p className="mt-4 text-gray-600">
              {hero.description}
            </p>
            <button className="mt-6 bg-[#082B5C] text-white px-6 py-3 rounded-xl">
              {hero.buttonText}
            </button>
          </div>

          {/* Save */}
          <button
            onClick={saveHero}
            className="bg-[#082B5C] hover:bg-[#061f45] transition text-white px-8 py-4 rounded-xl flex items-center gap-3"
          >
            <Save size={20} />
            Save Changes
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}