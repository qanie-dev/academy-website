"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import {
  User,
  GraduationCap,
  Trophy,
  Image as ImageIcon,
  Save,
  Plus,
  Trash2,
} from "lucide-react";

interface RisingStar {
  id: number;
  name: string;
  program: string;
  position: string;
  image: string;
  order: number;
  featured: boolean;
}

export default function RisingStarsPage() {
  const [students, setStudents] = useState<RisingStar[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudents();
  }, []);

  async function fetchStudents() {
    const res = await fetch("/api/rising-stars?admin=true");
    const data = await res.json();
    setStudents(data);
    setLoading(false);
  }

  const handleChange = (
    index: number,
    field: keyof RisingStar,
    value: string | boolean
  ) => {
    const updated = [...students];

    updated[index] = {
      ...updated[index],
      [field]: value,
    };

    setStudents(updated);
  };

  async function saveStudents() {
    const res = await fetch("/api/rising-stars", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(students),
    });

    if (res.ok) {
      alert("Rising Stars updated successfully.");
      fetchStudents();
    } else {
      alert("Something went wrong.");
    }
  }

  async function addStudent() {
    const res = await fetch("/api/rising-stars", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: "New Student",
        program: "Program Name",
        position: "Position",
        image: "/images/default-student.jpg",
        featured: false,
      }),
    });

    if (res.ok) {
      alert("Student added.");
      fetchStudents();
    } else {
      alert("Something went wrong.");
    }
  }

  async function deleteStudent(id: number) {
    if (!confirm("Delete this student?")) return;

    const res = await fetch("/api/rising-stars", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    if (res.ok) {
      alert("Student deleted.");
      fetchStudents();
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
              Rising Stars Management
            </h1>

            <p className="text-gray-500 mt-2">
              Manage your academy's top achievers.
            </p>
          </div>

          <button
            onClick={addStudent}
            className="bg-green-600 hover:bg-green-700 transition text-white px-6 py-3 rounded-xl flex items-center gap-2 font-semibold"
          >
            <Plus size={20} />
            Add Student
          </button>
        </div>

        <div className="space-y-8 mt-10">
          {students.map((student, index) => (
            <div
              key={student.id}
              className="bg-white rounded-3xl shadow-lg p-8"
            >
              <div className="flex justify-between items-start mb-8">
                <h2 className="text-2xl font-bold text-[#082B5C]">
                  Student {index + 1}
                </h2>

                <button
                  onClick={() => deleteStudent(student.id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl flex items-center gap-2"
                >
                  <Trash2 size={18} />
                  Delete
                </button>
              </div>

              {/* Name */}
              <div className="mb-6">
                <label className="font-semibold block mb-2 text-[#082B5C]">
                  Student Name
                </label>

                <div className="relative">
                  <User
                    className="absolute left-4 top-4 text-gray-400"
                    size={20}
                  />

                  <input
                    value={student.name}
                    onChange={(e) =>
                      handleChange(index, "name", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
                    placeholder="Enter student name"
                  />
                </div>
              </div>

              {/* Program */}
              <div className="mb-6">
                <label className="font-semibold block mb-2 text-[#082B5C]">
                  Program
                </label>

                <div className="relative">
                  <GraduationCap
                    className="absolute left-4 top-4 text-gray-400"
                    size={20}
                  />

                  <input
                    value={student.program}
                    onChange={(e) =>
                      handleChange(index, "program", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
                    placeholder="Enter program name"
                  />
                </div>
              </div>

              {/* Position */}
              <div className="mb-6">
                <label className="font-semibold block mb-2 text-[#082B5C]">
                  Position
                </label>

                <div className="relative">
                  <Trophy
                    className="absolute left-4 top-4 text-gray-400"
                    size={20}
                  />

                  <input
                    value={student.position}
                    onChange={(e) =>
                      handleChange(index, "position", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
                    placeholder="Enter position (e.g., 1st Position)"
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
                    className="absolute left-4 top-4 text-gray-400"
                    size={20}
                  />

                  <input
                    value={student.image}
                    onChange={(e) =>
                      handleChange(index, "image", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
                    placeholder="/images/student-name.jpg"
                  />
                </div>
              </div>

              {/* Featured */}
              <div className="border-t border-gray-200 pt-5 mt-2">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={student.featured}
                    onChange={(e) =>
                      handleChange(
                        index,
                        "featured",
                        e.target.checked
                      )
                    }
                    className="w-5 h-5 rounded border-gray-300 text-[#D4A017] focus:ring-[#D4A017] focus:ring-2 cursor-pointer"
                  />

                  <span className="font-semibold text-[#082B5C]">
                    Show on Home Page
                  </span>
                </label>

                <p className="text-sm text-gray-500 ml-8 mt-1">
                  When checked, this student will appear in the Rising Stars section on the homepage.
                </p>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={saveStudents}
          className="mt-10 bg-[#082B5C] hover:bg-[#061f45] transition text-white px-8 py-4 rounded-xl flex items-center gap-3 font-semibold"
        >
          <Save size={20} />
          Save All Changes
        </button>
      </div>
    </AdminLayout>
  );
}