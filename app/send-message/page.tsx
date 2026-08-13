
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Send,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

export default function SendMessagePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          message,
        }),
      });

      if (res.ok) {
        alert("Message sent successfully!");

        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      } else {
        alert("Something went wrong.");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="bg-[#F8FAFC] min-h-screen">

      {/* ================= HERO ================= */}
      <section className="bg-[#082B5C] py-8 sm:py-10 lg:py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

          <Link
            href="/"
            className="
              inline-flex
              items-center
              gap-2
              text-[#D4A017]
              hover:text-white
              transition
              text-sm
              sm:text-base
            "
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <p
            className="
              uppercase
              tracking-[2px]
              sm:tracking-[3px]
              text-[#D4A017]
              mt-7
              sm:mt-8
              font-semibold
              text-xs
              sm:text-sm
            "
          >
            Contact Us
          </p>

          <h1
            className="
              mt-3
              sm:mt-4
              text-3xl
              sm:text-4xl
              md:text-5xl
              font-serif
              font-bold
              text-white
              leading-tight
            "
          >
            Send Us A Message
          </h1>

          <p
            className="
              mt-4
              sm:mt-5
              max-w-2xl
              text-gray-300
              leading-7
              sm:leading-8
              text-sm
              sm:text-base
            "
          >
            We'd love to hear from you. Whether you have questions,
            feedback or suggestions, send us a message and our team
            will respond shortly.
          </p>

        </div>
      </section>


      {/* ================= CONTENT ================= */}
      <section className="py-12 sm:py-16 lg:py-20">

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

          <div
            className="
              grid
              grid-cols-1
              lg:grid-cols-2
              gap-10
              sm:gap-12
              lg:gap-16
              items-start
            "
          >

            {/* ================= LEFT SIDE ================= */}
            <div>

              <h2
                className="
                  text-3xl
                  sm:text-4xl
                  font-serif
                  font-bold
                  text-[#082B5C]
                "
              >
                Let's Talk
              </h2>

              <p
                className="
                  mt-4
                  sm:mt-5
                  text-gray-600
                  leading-7
                  sm:leading-8
                  text-sm
                  sm:text-base
                  max-w-xl
                "
              >
                Have a question about admissions, programs or anything
                else? Fill in the form and we'll get back to you as soon
                as possible.
              </p>


              {/* Contact Cards */}
              <div className="space-y-4 sm:space-y-6 mt-8 sm:mt-10">

                {/* Phone */}
                <div
                  className="
                    flex
                    items-center
                    gap-4
                    sm:gap-5
                    bg-white
                    p-4
                    sm:p-6
                    rounded-2xl
                    shadow-md
                    hover:shadow-lg
                    transition-shadow
                  "
                >

                  <div
                    className="
                      w-12
                      h-12
                      sm:w-14
                      sm:h-14
                      rounded-xl
                      bg-[#082B5C]
                      flex
                      items-center
                      justify-center
                      flex-shrink-0
                    "
                  >
                    <Phone
                      className="text-[#D4A017]"
                      size={20}
                    />
                  </div>

                  <div className="min-w-0">

                    <h3 className="font-bold text-[#082B5C]">
                      Phone
                    </h3>

                    <p className="text-gray-600 mt-1 text-sm sm:text-base break-words">
                      +92 300 1234567
                    </p>

                  </div>

                </div>


                {/* Email */}
                <div
                  className="
                    flex
                    items-center
                    gap-4
                    sm:gap-5
                    bg-white
                    p-4
                    sm:p-6
                    rounded-2xl
                    shadow-md
                    hover:shadow-lg
                    transition-shadow
                  "
                >

                  <div
                    className="
                      w-12
                      h-12
                      sm:w-14
                      sm:h-14
                      rounded-xl
                      bg-[#082B5C]
                      flex
                      items-center
                      justify-center
                      flex-shrink-0
                    "
                  >
                    <Mail
                      className="text-[#D4A017]"
                      size={20}
                    />
                  </div>

                  <div className="min-w-0">

                    <h3 className="font-bold text-[#082B5C]">
                      Email
                    </h3>

                    <p className="text-gray-600 mt-1 text-sm sm:text-base break-all">
                      info@nexoraacademy.com
                    </p>

                  </div>

                </div>


                {/* Address */}
                <div
                  className="
                    flex
                    items-center
                    gap-4
                    sm:gap-5
                    bg-white
                    p-4
                    sm:p-6
                    rounded-2xl
                    shadow-md
                    hover:shadow-lg
                    transition-shadow
                  "
                >

                  <div
                    className="
                      w-12
                      h-12
                      sm:w-14
                      sm:h-14
                      rounded-xl
                      bg-[#082B5C]
                      flex
                      items-center
                      justify-center
                      flex-shrink-0
                    "
                  >
                    <MapPin
                      className="text-[#D4A017]"
                      size={20}
                    />
                  </div>

                  <div className="min-w-0">

                    <h3 className="font-bold text-[#082B5C]">
                      Address
                    </h3>

                    <p className="text-gray-600 mt-1 text-sm sm:text-base leading-6">
                      Main Boulevard, Lahore, Pakistan
                    </p>

                  </div>

                </div>

              </div>

            </div>


            {/* ================= RIGHT SIDE / FORM ================= */}
            <div
              className="
                bg-white
                rounded-2xl
                sm:rounded-3xl
                shadow-xl
                p-5
                sm:p-8
                lg:p-10
              "
            >

              <h2
                className="
                  text-2xl
                  sm:text-3xl
                  font-serif
                  font-bold
                  text-[#082B5C]
                "
              >
                Send Us A Message
              </h2>


              <form
                onSubmit={handleSubmit}
                className="space-y-4 sm:space-y-6 mt-6 sm:mt-8"
              >

                {/* Name */}
                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="
                    w-full
                    border
                    border-gray-300
                    rounded-xl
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
                    text-sm
                    sm:text-base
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
                    border
                    border-gray-300
                    rounded-xl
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
                    text-sm
                    sm:text-base
                  "
                />


                {/* Phone */}
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="
                    w-full
                    border
                    border-gray-300
                    rounded-xl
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
                    text-sm
                    sm:text-base
                  "
                />


                {/* Message */}
                <textarea
                  rows={5}
                  placeholder="Your Message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  className="
                    w-full
                    border
                    border-gray-300
                    rounded-xl
                    px-4
                    sm:px-5
                    py-3.5
                    sm:py-4
                    text-[#082B5C]
                    placeholder:text-gray-400
                    resize-none
                    outline-none
                    focus:border-[#D4A017]
                    focus:ring-2
                    focus:ring-[#D4A017]/20
                    transition
                    text-sm
                    sm:text-base
                  "
                />


                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="
                    w-full
                    bg-[#082B5C]
                    hover:bg-[#061f45]
                    transition
                    text-white
                    py-3.5
                    sm:py-4
                    rounded-xl
                    font-semibold
                    flex
                    justify-center
                    items-center
                    gap-3
                    disabled:opacity-50
                    disabled:cursor-not-allowed
                    text-sm
                    sm:text-base
                  "
                >
                  {isSubmitting ? "Sending..." : "Send Message"}

                  <Send
                    size={18}
                    className="text-[#D4A017]"
                  />
                </button>

              </form>

            </div>

          </div>

        </div>

      </section>


      {/* ================= GOOGLE MAP ================= */}
      <section className="pb-12 sm:pb-16">

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

          <div
            className="
              rounded-2xl
              sm:rounded-3xl
              overflow-hidden
              shadow-xl
              bg-white
            "
          >

            <iframe
              src="https://www.google.com/maps?q=Lahore,Pakistan&output=embed"
              width="100%"
              height="400"
              loading="lazy"
              className="
                border-0
                w-full
                h-[280px]
                sm:h-[350px]
                lg:h-[400px]
              "
              title="Nexora Academy Location"
            />

          </div>

        </div>

      </section>

    </main>
  );
}
