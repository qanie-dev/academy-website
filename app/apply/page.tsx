
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  GraduationCap,
  BookOpen,
  Calendar,
  Send,
} from "lucide-react";

export default function ApplyNowPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    program: "",
    qualification: "",
    passingYear: "",
    message: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch("/api/applications", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      alert("Application submitted successfully!");

      setForm({
        name: "",
        email: "",
        phone: "",
        program: "",
        qualification: "",
        passingYear: "",
        message: "",
      });
    } else {
      alert("Something went wrong.");
    }
  }

  return (
    <main className="min-h-screen bg-[#F8FAFC] overflow-x-hidden">

      {/* ================= HERO ================= */}
      <section className="bg-[#082B5C] py-10 sm:py-12 lg:py-14">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#D4A017] hover:text-white transition text-sm sm:text-base"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[#D4A017] mt-7 sm:mt-8 font-semibold text-xs sm:text-sm">
            Admissions
          </p>

          <h1 className="mt-3 sm:mt-4 text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white">
            Apply Now
          </h1>

          <p className="mt-4 sm:mt-6 text-gray-300 max-w-2xl leading-7 sm:leading-8 text-sm sm:text-base">
            Complete the application form below and begin your journey with
            Nexora Academy. Our admissions team will contact you shortly.
          </p>

        </div>
      </section>

      {/* ================= FORM ================= */}
      <section className="py-10 sm:py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">

          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl p-5 sm:p-8 lg:p-10">

            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#082B5C] mb-6 sm:mb-8">
              Admission Application
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">

              {/* Name */}
              <div className="relative">
                <User
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={19}
                />

                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-xl pl-12 pr-4 py-3.5 sm:py-4 text-sm sm:text-base outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20 text-[#082B5C] placeholder:text-gray-400"
                />
              </div>

              {/* Email */}
              <div className="relative">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={19}
                />

                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={form.email}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      email: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-xl pl-12 pr-4 py-3.5 sm:py-4 text-sm sm:text-base outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20 text-[#082B5C] placeholder:text-gray-400"
                />
              </div>

              {/* Phone */}
              <div className="relative">
                <Phone
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={19}
                />

                <input
                  type="tel"
                  required
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      phone: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-xl pl-12 pr-4 py-3.5 sm:py-4 text-sm sm:text-base outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20 text-[#082B5C] placeholder:text-gray-400"
                />
              </div>

              {/* Program */}
              <div className="relative">
                <GraduationCap
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10"
                  size={19}
                />

                <select
                  required
                  value={form.program}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      program: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-xl pl-12 pr-4 py-3.5 sm:py-4 text-sm sm:text-base outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20 appearance-none text-[#082B5C] bg-white"
                >
                  <option value="">Select Program</option>
                  <option value="MDCAT Preparation">
                    MDCAT Preparation
                  </option>
                  <option value="ECAT Preparation">
                    ECAT Preparation
                  </option>
                  <option value="NUST Entry Test">
                    NUST Entry Test
                  </option>
                  <option value="FAST Entry Test">
                    FAST Entry Test
                  </option>
                  <option value="Computer Science Entry Test">
                    Computer Science Entry Test
                  </option>
                </select>
              </div>

              {/* Qualification */}
              <div className="relative">
                <BookOpen
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={19}
                />

                <input
                  type="text"
                  required
                  placeholder="Latest Qualification"
                  value={form.qualification}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      qualification: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-xl pl-12 pr-4 py-3.5 sm:py-4 text-sm sm:text-base outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20 text-[#082B5C] placeholder:text-gray-400"
                />
              </div>

              {/* Passing Year */}
              <div className="relative">
                <Calendar
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={19}
                />

                <input
                  type="number"
                  placeholder="Passing Year"
                  value={form.passingYear}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      passingYear: e.target.value,
                    })
                  }
                  min="1900"
                  max="2100"
                  className="w-full border border-gray-300 rounded-xl pl-12 pr-4 py-3.5 sm:py-4 text-sm sm:text-base outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20 text-[#082B5C] placeholder:text-gray-400"
                />
              </div>

              {/* Message */}
              <div className="relative">
                <textarea
                  rows={5}
                  placeholder="Additional Information (Optional)"
                  value={form.message}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      message: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-xl px-4 sm:px-5 py-3.5 sm:py-4 resize-none outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20 text-[#082B5C] placeholder:text-gray-400 text-sm sm:text-base font-sans"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-[#082B5C] hover:bg-[#061f45] transition text-white py-3.5 sm:py-4 rounded-xl flex justify-center items-center gap-3 font-semibold text-sm sm:text-base"
              >
                Submit Application

                <Send
                  size={18}
                  className="text-[#D4A017]"
                />
              </button>

            </form>
          </div>
        </div>
      </section>

    </main>
  );
}
