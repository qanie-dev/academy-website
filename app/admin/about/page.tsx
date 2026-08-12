"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import {
  Save,
  Type,
  FileText,
  Image as ImageIcon,
  Link as LinkIcon,
} from "lucide-react";

export default function AboutPage() {
  const [about, setAbout] = useState({
    subtitle: "",
    title: "",
    description: "",
    buttonText: "",
    buttonLink: "",
    image: "",
  });

  useEffect(() => {
    loadAbout();
  }, []);

  async function loadAbout() {
    const res = await fetch("/api/about");
    const data = await res.json();

    if (data) {
      setAbout(data);
    }
  }

  async function saveAbout() {
    const res = await fetch("/api/about", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(about),
    });

    if (res.ok) {
      alert("About Section Updated Successfully");
    }
  }

  return (
    <AdminLayout>
      <div className="max-w-5xl">
        <h1 className="text-4xl font-bold text-[#082B5C]">
          About Section
        </h1>
        <p className="text-gray-500 mt-2">
          Manage the About section of the homepage.
        </p>

        <div className="mt-10 bg-white rounded-3xl shadow-xl p-8 space-y-7">
          <div>
            <label className="font-semibold block mb-2 text-[#082B5C]">
              Subtitle
            </label>
            <div className="relative">
              <Type className="absolute left-4 top-4 text-gray-400" size={20} />
              <input
                value={about.subtitle}
                onChange={(e) =>
                  setAbout({
                    ...about,
                    subtitle: e.target.value,
                  })
                }
                className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
              />
            </div>
          </div>

          <div>
            <label className="font-semibold block mb-2 text-[#082B5C]">
              Title
            </label>
            <div className="relative">
              <Type className="absolute left-4 top-4 text-gray-400" size={20} />
              <input
                value={about.title}
                onChange={(e) =>
                  setAbout({
                    ...about,
                    title: e.target.value,
                  })
                }
                className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
              />
            </div>
          </div>

          <div>
            <label className="font-semibold block mb-2 text-[#082B5C]">
              Description
            </label>
            <div className="relative">
              <FileText className="absolute left-4 top-4 text-gray-400" size={20} />
              <textarea
                rows={6}
                value={about.description}
                onChange={(e) =>
                  setAbout({
                    ...about,
                    description: e.target.value,
                  })
                }
                className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 resize-none outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="font-semibold block mb-2 text-[#082B5C]">
                Button Text
              </label>
              <input
                value={about.buttonText}
                onChange={(e) =>
                  setAbout({
                    ...about,
                    buttonText: e.target.value,
                  })
                }
                className="w-full border border-gray-300 rounded-xl px-4 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
              />
            </div>

            <div>
              <label className="font-semibold block mb-2 text-[#082B5C]">
                Button Link
              </label>
              <div className="relative">
                <LinkIcon className="absolute left-4 top-4 text-gray-400" size={20} />
                <input
                  value={about.buttonLink}
                  onChange={(e) =>
                    setAbout({
                      ...about,
                      buttonLink: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="font-semibold block mb-2 text-[#082B5C]">
              Image Path
            </label>
            <div className="relative">
              <ImageIcon className="absolute left-4 top-4 text-gray-400" size={20} />
              <input
                value={about.image}
                onChange={(e) =>
                  setAbout({
                    ...about,
                    image: e.target.value,
                  })
                }
                className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
              />
            </div>
          </div>

          <button
            onClick={saveAbout}
            className="bg-[#082B5C] text-white px-8 py-4 rounded-xl flex items-center gap-3 hover:bg-[#061f45] transition"
          >
            <Save size={20} />
            Save Changes
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}