"use client";

import Link from "next/link";
import { ArrowLeft, Send } from "lucide-react";
import { useState } from "react";

export default function EnquirePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [program, setProgram] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);

    const res = await fetch("/api/enquiries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        phone,
        program,
        message,
      }),
    });

    if (res.ok) {
      alert("Enquiry submitted successfully!");
      setName("");
      setEmail("");
      setPhone("");
      setProgram("");
      setMessage("");
    } else {
      alert("Something went wrong. Please try again.");
    }
    
    setIsSubmitting(false);
  }

  return (
    <main className="min-h-screen bg-[#F8FAFC]">

      {/* Hero Section with Back Button */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">

          {/* Back */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#082B5C] hover:text-[#D4A017] font-semibold mb-10"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          {/* Heading */}
          <div className="text-center mb-14">
            <p className="uppercase tracking-[3px] text-[#D4A017] font-semibold">
              Admission Enquiry
            </p>
            <h1 className="mt-3 text-5xl font-serif font-bold text-[#082B5C]">
              Enquire Now
            </h1>
            <p className="mt-6 text-gray-600 text-lg">
              Have questions? Fill in the form below and our admission team
              will contact you shortly.
            </p>
          </div>

        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">
            <p className="uppercase tracking-[3px] text-[#D4A017] font-semibold">
              Why Choose Us
            </p>
            <h2 className="mt-3 text-4xl font-serif font-bold text-[#082B5C]">
              Why Students Choose Nexora Academy
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="bg-[#F8FAFC] rounded-3xl p-8 shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-[#082B5C]">
                Expert Faculty
              </h3>
              <p className="mt-3 text-gray-600">
                Experienced teachers dedicated to helping every student succeed.
              </p>
            </div>

            <div className="bg-[#F8FAFC] rounded-3xl p-8 shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-[#082B5C]">
                Modern Campus
              </h3>
              <p className="mt-3 text-gray-600">
                Smart classrooms, laboratories, and modern learning facilities.
              </p>
            </div>

            <div className="bg-[#F8FAFC] rounded-3xl p-8 shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-[#082B5C]">
                Practical Learning
              </h3>
              <p className="mt-3 text-gray-600">
                Real-world projects, workshops, and skill development programs.
              </p>
            </div>

            <div className="bg-[#F8FAFC] rounded-3xl p-8 shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-[#082B5C]">
                Career Support
              </h3>
              <p className="mt-3 text-gray-600">
                Guidance and mentoring to prepare students for future careers.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Enquiry Form Section */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto px-6">

          {/* Form */}
          <div className="bg-white rounded-3xl shadow-xl p-10">

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-xl border border-gray-300 bg-white px-5 py-4 text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
              />

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-xl border border-gray-300 bg-white px-5 py-4 text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full rounded-xl border border-gray-300 bg-white px-5 py-4 text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
              />

              <input
                type="text"
                placeholder="City"
                className="w-full rounded-xl border border-gray-300 bg-white px-5 py-4 text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
              />

              <input
                type="text"
                placeholder="Course Interested In"
                value={program}
                onChange={(e) => setProgram(e.target.value)}
                required
                className="w-full rounded-xl border border-gray-300 bg-white px-5 py-4 text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
              />

              <textarea
                rows={6}
                placeholder="Write your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="w-full rounded-xl border border-gray-300 bg-white px-5 py-4 text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="md:col-span-2 bg-[#082B5C] hover:bg-[#061f45] transition text-white py-4 rounded-xl font-semibold flex justify-center items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Submitting..." : "Submit Enquiry"}
                <Send size={18} className="text-[#D4A017]" />
              </button>

            </form>

          </div>

        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-[#FFFDF8] py-20">
        <div className="max-w-5xl mx-auto px-6">

          <div className="text-center mb-12">
            <p className="uppercase tracking-[3px] text-[#D4A017] font-semibold">
              FAQs
            </p>
            <h2 className="mt-3 text-4xl font-serif font-bold text-[#082B5C]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">

            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <h3 className="font-bold text-xl text-[#082B5C]">
                What is the admission process?
              </h3>
              <p className="mt-3 text-gray-600">
                Fill out the enquiry form, submit the required documents, and our admissions team will contact you with the next steps.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <h3 className="font-bold text-xl text-[#082B5C]">
                Are scholarships available?
              </h3>
              <p className="mt-3 text-gray-600">
                Yes, merit-based scholarships are available for eligible students.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <h3 className="font-bold text-xl text-[#082B5C]">
                How long does the admission process take?
              </h3>
              <p className="mt-3 text-gray-600">
                Typically 3–7 working days after submitting all required documents.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <h3 className="font-bold text-xl text-[#082B5C]">
                Can I visit the campus before applying?
              </h3>
              <p className="mt-3 text-gray-600">
                Absolutely! We encourage prospective students and parents to schedule a campus visit.
              </p>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
}