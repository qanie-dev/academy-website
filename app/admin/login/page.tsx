"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, Lock, ShieldCheck } from "lucide-react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      alert("Login Successful");
      router.push("/admin/dashboard");
    } else {
      alert(data.message);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#F8FAFC] via-white to-[#EEF4FF] flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2">
        {/* Left Side */}
        <div className="hidden lg:flex flex-col justify-center bg-[#082B5C] p-12 text-white">
          <div className="w-20 h-20 rounded-full bg-[#D4A017]/20 flex items-center justify-center mb-8">
            <ShieldCheck size={42} className="text-[#D4A017]" />
          </div>
          <p className="uppercase tracking-[4px] text-[#D4A017] font-semibold">
            Nexora Academy
          </p>
          <h1 className="mt-5 text-5xl font-serif font-bold leading-tight">
            Admin Portal
          </h1>
          <p className="mt-6 text-gray-300 leading-8">
            Login to manage your academy website, programs,
            teachers, gallery, enquiries and much more.
          </p>
        </div>

        {/* Right Side */}
        <div className="p-10 lg:p-7">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#082B5C] hover:text-[#D4A017] transition"
          >
            <ArrowLeft size={18} />
            Back to Website
          </Link>

          <h2 className="mt-10 text-4xl font-serif font-bold text-[#082B5C]">
            Admin Login
          </h2>
          <p className="mt-3 text-gray-500">
            Enter your administrator credentials.
          </p>

          <form className="mt-10 space-y-6" onSubmit={handleLogin}>
            {/* Email */}
            <div>
              <label className="block mb-2 font-medium text-[#082B5C]">
                Email Address
              </label>
              <div className="relative">
                <Mail size={20} className="absolute left-4 top-4 text-gray-400" />
                <input
                  type="email"
                  placeholder="admin@nexora.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl pl-12 pr-4 py-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block mb-2 font-medium text-[#082B5C]">
                Password
              </label>
              <div className="relative">
                <Lock size={20} className="absolute left-4 top-4 text-gray-400" />
                <input
                  type="password"
                  placeholder="********"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl pl-12 pr-4 py-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#082B5C] hover:bg-[#061f45] transition text-white py-4 rounded-xl font-semibold text-lg"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}