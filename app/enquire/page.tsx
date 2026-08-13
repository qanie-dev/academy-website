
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

    try {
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
    } catch (error) {
      console.error("Error submitting enquiry:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F8FAFC] overflow-x-hidden">

      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">

          {/* Back */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#082B5C] hover:text-[#D4A017] font-semibold transition"
          >
            <ArrowLeft size={18} />
            <span>Back to Home</span>
          </Link>

          {/* Heading */}
          <div className="text-center mt-12 sm:mt-14 lg:mt-16 mb-10 sm:mb-14">

            <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[#D4A017] font-semibold text-sm">
              Admission Enquiry
            </p>

            <h1 className="mt-3 sm:mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#082B5C] leading-tight">
              Enquire Now
            </h1>

            <p className="mt-5 sm:mt-6 text-gray-600 text-base sm:text-lg leading-7 sm:leading-8 max-w-2xl mx-auto px-1">
              Have questions? Fill in the form below and our admission team
              will contact you shortly.
            </p>

          </div>
        </div>
      </section>


      {/* =========================================================
          WHY CHOOSE US
      ========================================================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">

          <div className="text-center mb-10 sm:mb-12 lg:mb-14">

            <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[#D4A017] font-semibold text-sm">
              Why Choose Us
            </p>

            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#082B5C] leading-tight">
              Why Students Choose Nexora Academy
            </h2>

          </div>


          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">

            {/* Card 1 */}
            <div className="bg-[#F8FAFC] rounded-3xl p-6 sm:p-7 lg:p-8 shadow-md hover:shadow-lg transition-shadow">

              <h3 className="text-xl font-bold text-[#082B5C]">
                Expert Faculty
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                Experienced teachers dedicated to helping every student succeed.
              </p>

            </div>


            {/* Card 2 */}
            <div className="bg-[#F8FAFC] rounded-3xl p-6 sm:p-7 lg:p-8 shadow-md hover:shadow-lg transition-shadow">

              <h3 className="text-xl font-bold text-[#082B5C]">
                Modern Campus
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                Smart classrooms, laboratories, and modern learning facilities.
              </p>

            </div>


            {/* Card 3 */}
            <div className="bg-[#F8FAFC] rounded-3xl p-6 sm:p-7 lg:p-8 shadow-md hover:shadow-lg transition-shadow">

              <h3 className="text-xl font-bold text-[#082B5C]">
                Practical Learning
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                Real-world projects, workshops, and skill development programs.
              </p>

            </div>


            {/* Card 4 */}
            <div className="bg-[#F8FAFC] rounded-3xl p-6 sm:p-7 lg:p-8 shadow-md hover:shadow-lg transition-shadow">

              <h3 className="text-xl font-bold text-[#082B5C]">
                Career Support
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                Guidance and mentoring to prepare students for future careers.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* =========================================================
          ENQUIRY FORM
      ========================================================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">

          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl p-5 sm:p-8 lg:p-10">

            {/* Form Heading */}
            <div className="mb-7 sm:mb-8">

              <p className="uppercase tracking-[2px] text-[#D4A017] font-semibold text-sm">
                Get Started
              </p>

              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#082B5C]">
                Send Your Enquiry
              </h2>

              <p className="mt-3 text-gray-500 leading-7">
                Fill out the form and our admissions team will get back to you.
              </p>

            </div>


            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6"
            >

              {/* Full Name */}
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="
                  w-full
                  min-w-0
                  rounded-xl
                  border
                  border-gray-300
                  bg-white
                  px-4
                  sm:px-5
                  py-3.5
                  sm:py-4
                  text-[#082B5C]
                  placeholder:text-gray-400
                  outline-none
                  focus:border-[#D4A017]
                  focus:ring-2
                  focus:ring-[#D4A017]/20
                  transition
                "
              />


              {/* Email */}
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="
                  w-full
                  min-w-0
                  rounded-xl
                  border
                  border-gray-300
                  bg-white
                  px-4
                  sm:px-5
                  py-3.5
                  sm:py-4
                  text-[#082B5C]
                  placeholder:text-gray-400
                  outline-none
                  focus:border-[#D4A017]
                  focus:ring-2
                  focus:ring-[#D4A017]/20
                  transition
                "
              />


              {/* Phone */}
              <input
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="
                  w-full
                  min-w-0
                  rounded-xl
                  border
                  border-gray-300
                  bg-white
                  px-4
                  sm:px-5
                  py-3.5
                  sm:py-4
                  text-[#082B5C]
                  placeholder:text-gray-400
                  outline-none
                  focus:border-[#D4A017]
                  focus:ring-2
                  focus:ring-[#D4A017]/20
                  transition
                "
              />


              {/* City */}
              <input
                type="text"
                placeholder="City"
                className="
                  w-full
                  min-w-0
                  rounded-xl
                  border
                  border-gray-300
                  bg-white
                  px-4
                  sm:px-5
                  py-3.5
                  sm:py-4
                  text-[#082B5C]
                  placeholder:text-gray-400
                  outline-none
                  focus:border-[#D4A017]
                  focus:ring-2
                  focus:ring-[#D4A017]/20
                  transition
                "
              />


              {/* Course */}
              <input
                type="text"
                placeholder="Course Interested In"
                value={program}
                onChange={(e) => setProgram(e.target.value)}
                required
                className="
                  w-full
                  min-w-0
                  rounded-xl
                  border
                  border-gray-300
                  bg-white
                  px-4
                  sm:px-5
                  py-3.5
                  sm:py-4
                  text-[#082B5C]
                  placeholder:text-gray-400
                  outline-none
                  focus:border-[#D4A017]
                  focus:ring-2
                  focus:ring-[#D4A017]/20
                  transition
                "
              />


              {/* Message */}
              <textarea
                rows={6}
                placeholder="Write your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="
                  w-full
                  min-w-0
                  md:col-span-2
                  rounded-xl
                  border
                  border-gray-300
                  bg-white
                  px-4
                  sm:px-5
                  py-3.5
                  sm:py-4
                  text-[#082B5C]
                  placeholder:text-gray-400
                  outline-none
                  resize-none
                  focus:border-[#D4A017]
                  focus:ring-2
                  focus:ring-[#D4A017]/20
                  transition
                "
              />


              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="
                  md:col-span-2
                  w-full
                  bg-[#082B5C]
                  hover:bg-[#061f45]
                  transition
                  text-white
                  py-3.5
                  sm:py-4
                  px-6
                  rounded-xl
                  font-semibold
                  flex
                  justify-center
                  items-center
                  gap-3
                  disabled:opacity-50
                  disabled:cursor-not-allowed
                "
              >
                {isSubmitting ? "Submitting..." : "Submit Enquiry"}

                <Send
                  size={18}
                  className="text-[#D4A017]"
                />
              </button>

            </form>

          </div>

        </div>
      </section>


      {/* =========================================================
          FAQ
      ========================================================= */}
      <section className="bg-[#FFFDF8] py-14 sm:py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">

          <div className="text-center mb-10 sm:mb-12">

            <p className="uppercase tracking-[2px] sm:tracking-[3px] text-[#D4A017] font-semibold text-sm">
              FAQs
            </p>

            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#082B5C] leading-tight">
              Frequently Asked Questions
            </h2>

          </div>


          <div className="space-y-4 sm:space-y-6">

            {/* FAQ 1 */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 lg:p-7 shadow-md hover:shadow-lg transition-shadow">

              <h3 className="font-bold text-lg sm:text-xl text-[#082B5C]">
                What is the admission process?
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                Fill out the enquiry form, submit the required documents, and
                our admissions team will contact you with the next steps.
              </p>

            </div>


            {/* FAQ 2 */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 lg:p-7 shadow-md hover:shadow-lg transition-shadow">

              <h3 className="font-bold text-lg sm:text-xl text-[#082B5C]">
                Are scholarships available?
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                Yes, merit-based scholarships are available for eligible
                students.
              </p>

            </div>


            {/* FAQ 3 */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 lg:p-7 shadow-md hover:shadow-lg transition-shadow">

              <h3 className="font-bold text-lg sm:text-xl text-[#082B5C]">
                How long does the admission process take?
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                Typically 3–7 working days after submitting all required
                documents.
              </p>

            </div>


            {/* FAQ 4 */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 lg:p-7 shadow-md hover:shadow-lg transition-shadow">

              <h3 className="font-bold text-lg sm:text-xl text-[#082B5C]">
                Can I visit the campus before applying?
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                Absolutely! We encourage prospective students and parents to
                schedule a campus visit.
              </p>

            </div>

          </div>

        </div>
      </section>

    </main>
  );
}
