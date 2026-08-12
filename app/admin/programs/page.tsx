"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import {
  BookOpen,
  Tag,
  FileText,
  Image as ImageIcon,
  Save,
  Trash2,
  Plus,
} from "lucide-react";

interface Program {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  order: number;
  featured: boolean; // Added featured field
}

export default function ProgramsPage() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPrograms();
  }, []);

  async function fetchPrograms() {
    const res = await fetch("/api/admin/programs");
    const data = await res.json();
    setPrograms(data);
    setLoading(false);
  }

  const handleChange = (
    index: number,
    field: keyof Program,
    value: string | boolean
  ) => {
    const updated = [...programs];
    updated[index] = {
      ...updated[index],
      [field]: value,
    };

    setPrograms(updated);
  };

  async function savePrograms() {
    const res = await fetch("/api/admin/programs", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(programs),
    });

    if (res.ok) {
      alert("Programs Updated Successfully");
    } else {
      alert("Something went wrong.");
    }
  }

  async function deleteProgram(id: number) {
    if (!confirm("Delete this program?")) return;

    const res = await fetch("/api/admin/programs", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    if (res.ok) {
      alert("Program deleted successfully");
      fetchPrograms();
    } else {
      alert("Something went wrong.");
    }
  }

  async function addProgram() {
    const res = await fetch("/api/admin/programs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: "New Program",
        category: "Category",
        description: "Description",
        image: "/images/default.jpg",
        order: programs.length, // Add order based on current length
        featured: false, // Default to false for new programs
      }),
    });

    if (res.ok) {
      alert("New program added");
      fetchPrograms();
    } else {
      alert("Something went wrong.");
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <h2 className="text-2xl font-bold text-[#082B5C]">
          Loading...
        </h2>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-6xl">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-[#082B5C]">
              Programs Management
            </h1>
            <p className="text-gray-500 mt-2">
              Edit your homepage programs.
            </p>
          </div>
          <button
            onClick={addProgram}
            className="bg-green-600 hover:bg-green-700 transition text-white px-6 py-3 rounded-xl flex items-center gap-2 font-semibold"
          >
            <Plus size={20} />
            Add Program
          </button>
        </div>

        <div className="space-y-8 mt-10">
          {programs.map((program, index) => (
            <div
              key={program.id}
              className="bg-white rounded-3xl shadow-lg p-8 relative"
            >
              <div className="flex justify-between items-start mb-8">
                <h2 className="text-2xl font-bold text-[#082B5C]">
                  Program {index + 1}
                </h2>
                <button
                  onClick={() => deleteProgram(program.id)}
                  className="bg-red-600 hover:bg-red-700 transition text-white px-5 py-2 rounded-xl flex items-center gap-2 font-semibold"
                >
                  <Trash2 size={18} />
                  Delete
                </button>
              </div>

              {/* Category */}
              <div className="mb-6">
                <label className="font-semibold block mb-2 text-[#082B5C]">
                  Category
                </label>
                <div className="relative">
                  <Tag
                    size={20}
                    className="absolute left-4 top-4 text-gray-400"
                  />
                  <input
                    value={program.category}
                    onChange={(e) =>
                      handleChange(
                        index,
                        "category",
                        e.target.value
                      )
                    }
                    className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
                  />
                </div>
              </div>

              {/* Title */}
              <div className="mb-6">
                <label className="font-semibold block mb-2 text-[#082B5C]">
                  Title
                </label>
                <div className="relative">
                  <BookOpen
                    size={20}
                    className="absolute left-4 top-4 text-gray-400"
                  />
                  <input
                    value={program.title}
                    onChange={(e) =>
                      handleChange(
                        index,
                        "title",
                        e.target.value
                      )
                    }
                    className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
                  />
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <label className="font-semibold block mb-2 text-[#082B5C]">
                  Description
                </label>
                <div className="relative">
                  <FileText
                    size={20}
                    className="absolute left-4 top-4 text-gray-400"
                  />
                  <textarea
                    rows={4}
                    value={program.description}
                    onChange={(e) =>
                      handleChange(
                        index,
                        "description",
                        e.target.value
                      )
                    }
                    className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 resize-none outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
                  />
                </div>
              </div>

              {/* Image */}
              <div className="mb-6">
                <label className="font-semibold block mb-2 text-[#082B5C]">
                  Image Path
                </label>
                <div className="relative">
                  <ImageIcon
                    size={20}
                    className="absolute left-4 top-4 text-gray-400"
                  />
                  <input
                    value={program.image}
                    onChange={(e) =>
                      handleChange(
                        index,
                        "image",
                        e.target.value
                      )
                    }
                    className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
                  />
                </div>
              </div>

              {/* Featured Checkbox */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id={`featured-${program.id}`}
                    checked={program.featured || false}
                    onChange={(e) =>
                      handleChange(
                        index,
                        "featured",
                        e.target.checked
                      )
                    }
                    className="w-5 h-5 rounded border-gray-300 text-[#D4A017] focus:ring-[#D4A017] focus:ring-2 cursor-pointer"
                  />
                  <label 
                    htmlFor={`featured-${program.id}`}
                    className="font-semibold text-[#082B5C] cursor-pointer"
                  >
                    Show on Home Page
                  </label>
                </div>
                <p className="text-sm text-gray-500 mt-1 ml-8">
                  When checked, this program will be displayed on the homepage featured section.
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Save Button */}
        <div className="mt-10 flex gap-4">
          <button
            onClick={savePrograms}
            className="bg-[#082B5C] hover:bg-[#061f45] transition text-white px-8 py-4 rounded-xl flex items-center gap-3 font-semibold"
          >
            <Save size={20} />
            Save All Changes
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}