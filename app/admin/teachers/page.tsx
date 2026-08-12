"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { User, BookOpen, FileText, Image, Save, Plus, Trash2 } from "lucide-react";

interface Teacher {
  id: number;
  name: string;
  subject: string;
  description: string;
  image: string;
  order: number;
  featured: boolean; // Added featured field
}

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);

  useEffect(() => {
    fetchTeachers();
  }, []);

  async function fetchTeachers() {
    const res = await fetch("/api/teachers/all");
    const data = await res.json();
    setTeachers(data);
  }

  const handleChange = (
    index: number,
    field: keyof Teacher,
    value: string | boolean // Updated to accept boolean for checkbox
  ) => {
    const updated = [...teachers];
    updated[index] = {
      ...updated[index],
      [field]: value,
    };
    setTeachers(updated);
  };

  async function saveTeachers() {
    const res = await fetch("/api/teachers/all", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(teachers),
    });

    if (res.ok) {
      alert("Teachers Updated Successfully");
    } else {
      alert("Something went wrong.");
    }
  }

  async function addTeacher() {
    const res = await fetch("/api/teachers/all", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: "New Teacher",
        subject: "Subject",
        description: "Teacher Description",
        image: "/images/default-teacher.jpg",
        order: teachers.length, // Added order based on current length
        featured: false, // Default to false for new teachers
      }),
    });

    if (res.ok) {
      alert("New teacher added");
      fetchTeachers();
    } else {
      alert("Something went wrong.");
    }
  }

  async function deleteTeacher(id: number) {
    const confirmDelete = confirm("Are you sure you want to delete this teacher?");

    if (!confirmDelete) return;

    const res = await fetch("/api/teachers/all", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    if (res.ok) {
      alert("Teacher deleted successfully");
      fetchTeachers();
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
              Teachers Management
            </h1>
            <p className="text-gray-500 mt-2">
              Manage your teachers and educators.
            </p>
          </div>
          <button
            onClick={addTeacher}
            className="bg-green-600 hover:bg-green-700 transition text-white px-6 py-3 rounded-xl flex items-center gap-2 font-semibold"
          >
            <Plus size={20} />
            Add Teacher
          </button>
        </div>

        <div className="space-y-8 mt-10">
          {teachers.map((teacher, index) => (
            <div
              key={teacher.id}
              className="bg-white rounded-3xl shadow-lg p-8 relative"
            >
              <div className="flex justify-between items-start mb-8">
                <h2 className="text-2xl font-bold text-[#082B5C]">
                  Teacher {index + 1}
                </h2>
                <button
                  onClick={() => deleteTeacher(teacher.id)}
                  className="bg-red-600 hover:bg-red-700 transition text-white px-5 py-2 rounded-xl flex items-center gap-2 font-semibold"
                >
                  <Trash2 size={18} />
                  Delete
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="font-semibold block mb-2 text-[#082B5C]">
                    Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-4 text-gray-400" size={20} />
                    <input
                      value={teacher.name}
                      onChange={(e) =>
                        handleChange(index, "name", e.target.value)
                      }
                      className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold block mb-2 text-[#082B5C]">
                    Subject
                  </label>
                  <div className="relative">
                    <BookOpen className="absolute left-4 top-4 text-gray-400" size={20} />
                    <input
                      value={teacher.subject}
                      onChange={(e) =>
                        handleChange(index, "subject", e.target.value)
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
                      rows={4}
                      value={teacher.description}
                      onChange={(e) =>
                        handleChange(index, "description", e.target.value)
                      }
                      className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 resize-none outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold block mb-2 text-[#082B5C]">
                    Image
                  </label>
                  <div className="relative">
                    <Image className="absolute left-4 top-4 text-gray-400" size={20} />
                    <input
                      value={teacher.image}
                      onChange={(e) =>
                        handleChange(index, "image", e.target.value)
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
                      id={`featured-${teacher.id}`}
                      checked={teacher.featured || false}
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
                    When checked, this teacher will be displayed on the homepage featured section.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={saveTeachers}
          className="mt-10 bg-[#082B5C] hover:bg-[#061f45] transition text-white px-8 py-4 rounded-xl flex items-center gap-3"
        >
          <Save size={18} />
          Save All Changes
        </button>
      </div>
    </AdminLayout>
  );
}