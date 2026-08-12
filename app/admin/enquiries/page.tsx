"use client";

import { useEffect, useState } from "react";

export default function EnquiriesPage() {
  const [enquiries, setEnquiries] = useState([]);

  async function fetchEnquiries() {
    const res = await fetch("/api/enquiries");
    const data = await res.json();
    setEnquiries(data);
  }

  async function deleteEnquiry(id: number) {
    if (!confirm("Delete this enquiry?")) return;

    await fetch("/api/enquiries", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    fetchEnquiries();
  }

  useEffect(() => {
    fetchEnquiries();
  }, []);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">
        Student Enquiries
      </h1>

      <div className="space-y-6">
        {enquiries.map((item: any) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-200 p-6"
          >
            <div className="flex flex-col space-y-3">
              <h2 className="text-xl font-bold text-gray-900">
                {item.name}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600">
                <p className="flex items-center">
                  <span className="font-medium text-gray-700 mr-1">Email:</span> 
                  <span className="text-gray-600">{item.email}</span>
                </p>
                <p className="flex items-center">
                  <span className="font-medium text-gray-700 mr-1">Phone:</span> 
                  <span className="text-gray-600">{item.phone}</span>
                </p>
                <p className="flex items-center sm:col-span-2">
                  <span className="font-medium text-gray-700 mr-1">Program:</span> 
                  <span className="text-gray-600">{item.program}</span>
                </p>
              </div>

              <div className="mt-2 p-4 bg-gray-50 rounded-lg border border-gray-100">
                <p className="text-gray-700 leading-relaxed">
                  {item.message}
                </p>
              </div>

              <button
                onClick={() => deleteEnquiry(item.id)}
                className="mt-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg transition-colors duration-200 self-start"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {enquiries.length === 0 && (
          <div className="text-center py-12 bg-gray-50 rounded-xl border border-gray-200">
            <p className="text-gray-500 text-lg">No enquiries yet</p>
          </div>
        )}
      </div>
    </div>
  );
}