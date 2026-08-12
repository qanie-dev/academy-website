"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Trash2 } from "lucide-react";

interface Application {
  id: number;
  name: string;
  email: string;
  phone: string;
  program: string;
  qualification: string;
  passingYear: string;
  message: string;
}

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  async function fetchApplications() {
    const res = await fetch("/api/applications/all");
    const data = await res.json();
    setApplications(data);
  }

  async function deleteApplication(id: number) {
    if (!confirm("Delete this application?")) return;

    const res = await fetch("/api/applications/all", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    if (res.ok) {
      fetchApplications();
    }
  }

  return (
    <AdminLayout>
      <div className="max-w-7xl">
        <h1 className="text-4xl font-bold text-[#082B5C]">
          Applications
        </h1>

        <p className="text-gray-500 mt-2">
          Students who applied online.
        </p>

        {/* Applications List */}
        <div className="space-y-6 mt-10">
          {applications.map((app) => (
            <div
              key={app.id}
              className="bg-white rounded-3xl shadow-lg p-8 transition hover:shadow-xl"
            >
              <div className="flex justify-between">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-[#082B5C]">
                    {app.name}
                  </h2>

                  <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
                    <p className="text-[#082B5C]">
                      <strong className="text-[#082B5C]">Email:</strong>{" "}
                      <span className="text-gray-700">{app.email}</span>
                    </p>

                    <p className="text-[#082B5C]">
                      <strong className="text-[#082B5C]">Phone:</strong>{" "}
                      <span className="text-gray-700">{app.phone}</span>
                    </p>

                    <p className="text-[#082B5C]">
                      <strong className="text-[#082B5C]">Program:</strong>{" "}
                      <span className="text-gray-700">{app.program}</span>
                    </p>

                    <p className="text-[#082B5C]">
                      <strong className="text-[#082B5C]">Qualification:</strong>{" "}
                      <span className="text-gray-700">{app.qualification}</span>
                    </p>

                    <p className="text-[#082B5C]">
                      <strong className="text-[#082B5C]">Passing Year:</strong>{" "}
                      <span className="text-gray-700">{app.passingYear}</span>
                    </p>
                  </div>

                  {app.message && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <p className="text-[#082B5C]">
                        <strong className="text-[#082B5C]">Message:</strong>
                      </p>
                      <p className="mt-1 text-gray-700 leading-relaxed">
                        {app.message}
                      </p>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => deleteApplication(app.id)}
                  className="bg-red-600 hover:bg-red-700 transition text-white px-5 py-2 rounded-xl flex items-center gap-2 h-fit ml-4 font-semibold"
                >
                  <Trash2 size={18} />
                  Delete
                </button>
              </div>
            </div>
          ))}

          {applications.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl shadow-lg">
              <div className="text-gray-300 text-6xl mb-4">📋</div>
              <p className="text-gray-500 text-lg font-medium">No applications found.</p>
              <p className="text-gray-400 text-sm mt-2">
                Applications submitted through the website will appear here.
              </p>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}