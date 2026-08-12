"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Image as ImageIcon, Type, Save, Plus, Trash2 } from "lucide-react";

interface GalleryImage {
  id: number;
  image: string;
  alt: string;
  order: number;
  featured: boolean; // Added featured field
}

export default function GalleryPage() {
  const [gallery, setGallery] = useState<GalleryImage[]>([]);

  useEffect(() => {
    fetchGallery();
  }, []);

  async function fetchGallery() {
    const res = await fetch("/api/gallery/all");
    const data = await res.json();
    setGallery(data);
  }

  const handleChange = (
    index: number,
    field: keyof GalleryImage,
    value: string | boolean // Updated to accept boolean for checkbox
  ) => {
    const updated = [...gallery];
    updated[index] = {
      ...updated[index],
      [field]: value,
    };
    setGallery(updated);
  };

  async function saveGallery() {
    const res = await fetch("/api/gallery/all", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(gallery),
    });

    if (res.ok) {
      alert("Gallery Updated Successfully");
    } else {
      alert("Something went wrong.");
    }
  }

  async function addImage() {
    const res = await fetch("/api/gallery/all", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        image: "/images/default.jpg",
        alt: "New Image",
        order: gallery.length, // Added order based on current length
        featured: false, // Default to false for new images
      }),
    });

    if (res.ok) {
      alert("New image added");
      fetchGallery();
    } else {
      alert("Something went wrong.");
    }
  }

  async function deleteImage(id: number) {
    const confirmDelete = confirm("Delete this image?");

    if (!confirmDelete) return;

    const res = await fetch("/api/gallery/all", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    if (res.ok) {
      alert("Image deleted successfully");
      fetchGallery();
    } else {
      alert("Something went wrong.");
    }
  }

  return (
    <AdminLayout>
      <div className="max-w-6xl">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-[#082B5C]">
              Gallery Management
            </h1>
            <p className="text-gray-500 mt-2">
              Manage your gallery images.
            </p>
          </div>
          <button
            onClick={addImage}
            className="bg-green-600 hover:bg-green-700 transition text-white px-6 py-3 rounded-xl flex items-center gap-2 font-semibold"
          >
            <Plus size={20} />
            Add Image
          </button>
        </div>

        <div className="space-y-8 mt-10">
          {gallery.map((item, index) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl shadow-lg p-8 relative"
            >
              <div className="flex justify-between items-start mb-8">
                <h2 className="text-2xl font-bold text-[#082B5C]">
                  Image {index + 1}
                </h2>
                <button
                  onClick={() => deleteImage(item.id)}
                  className="bg-red-600 hover:bg-red-700 transition text-white px-5 py-2 rounded-xl flex items-center gap-2 font-semibold"
                >
                  <Trash2 size={18} />
                  Delete
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block mb-2 font-semibold text-[#082B5C]">
                    Image Path
                  </label>
                  <div className="relative">
                    <ImageIcon className="absolute left-4 top-4 text-gray-400" size={20} />
                    <input
                      value={item.image}
                      onChange={(e) =>
                        handleChange(index, "image", e.target.value)
                      }
                      className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 font-semibold text-[#082B5C]">
                    Alt Text
                  </label>
                  <div className="relative">
                    <Type className="absolute left-4 top-4 text-gray-400" size={20} />
                    <input
                      value={item.alt}
                      onChange={(e) =>
                        handleChange(index, "alt", e.target.value)
                      }
                      className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
                    />
                  </div>
                </div>

                {/* Featured Checkbox */}
                <div className="mt-5 pt-5 border-t border-gray-200">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      id={`featured-${item.id}`}
                      checked={item.featured || false}
                      onChange={(e) =>
                        handleChange(index, "featured", e.target.checked)
                      }
                      className="w-5 h-5 rounded border-gray-300 text-[#D4A017] focus:ring-[#D4A017] focus:ring-2 cursor-pointer"
                    />
                    <span className="font-semibold text-[#082B5C]">
                      Show on Home Page
                    </span>
                  </label>
                  <p className="text-sm text-gray-500 mt-1 ml-8">
                    When checked, this image will appear in the homepage gallery section.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={saveGallery}
          className="mt-10 bg-[#082B5C] hover:bg-[#061f45] transition text-white px-8 py-4 rounded-xl flex items-center gap-3"
        >
          <Save size={18} />
          Save All Changes
        </button>
      </div>
    </AdminLayout>
  );
}