"use client";

import { Newspaper } from "lucide-react";
import {
  Trophy,
  MessageSquareQuote,
} from "lucide-react";
import { FileCheck } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  House,
  FileText,
  BookOpen,
  Users,
  Image,
  Mail,
  ClipboardList,
  LogOut,
  GraduationCap,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Hero",
    href: "/admin/hero",
    icon: House,
  },
  {
    title: "About",
    href: "/admin/about",
    icon: FileText,
  },
  {
    title: "Programs",
    href: "/admin/programs",
    icon: BookOpen,
  },
  {
    title: "Teachers",
    href: "/admin/teachers",
    icon: Users,
  },
  {
    title: "Gallery",
    href: "/admin/gallery",
    icon: Image,
  },
  {
    title: "Rising-Stars",
    href: "/admin/rising-stars",
    icon: Trophy,
  },
  {
    title: "NewsEvents",
    href: "/admin/news-events",
    icon: Newspaper,
  },
  
  {
  title: "Applications",
  href: "/admin/applications",
  icon: FileCheck,
  },
  {
    title: "Messages",
    href: "/admin/messages",
    icon: Mail,
  },
  {
    title: "Enquiries",
    href: "/admin/enquiries",
    icon: ClipboardList,
  },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const logout = () => {
    document.cookie =
      "adminToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    router.push("/admin/login");
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">

      {/* Sidebar */}

      <aside className="w-72 bg-[#082B5C] text-white flex flex-col">

        {/* Logo */}

        <div className="h-24 flex items-center justify-center border-b border-white/10">

          <div className="flex items-center gap-3">

            <GraduationCap
              size={36}
              className="text-[#D4A017]"
            />

            <div>

              <h2 className="text-2xl font-bold">
                Nexora
              </h2>

              <p className="text-xs tracking-[3px] text-gray-300">
                ADMIN PANEL
              </p>

            </div>

          </div>

        </div>

        {/* Menu */}

        <div className="flex-1 py-6">

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className={`mx-4 mb-2 flex items-center gap-4 rounded-xl px-5 py-4 transition
                ${
                  pathname === item.href
                    ? "bg-[#D4A017] text-white"
                    : "hover:bg-white/10"
                }`}
              >
                <Icon size={22} />

                <span className="font-medium">
                  {item.title}
                </span>

              </Link>
            );
          })}

        </div>

        {/* Logout */}

        <div className="p-5">

          <button
            onClick={logout}
            className="w-full bg-red-500 hover:bg-red-600 rounded-xl py-3 flex justify-center items-center gap-3 transition"
          >

            <LogOut size={20} />

            Logout

          </button>

        </div>

      </aside>

      {/* Main */}

      <div className="flex-1">

        {/* Top Navbar */}

        <header className="h-20 bg-white shadow-sm flex items-center justify-between px-8">

          <div>

            <h1 className="text-3xl font-bold text-[#082B5C]">

              Admin Dashboard

            </h1>

            <p className="text-gray-500">

              Welcome back, Administrator

            </p>

          </div>

        </header>

        {/* Page Content */}

        <main className="p-8">

          {children}

        </main>

      </div>

    </div>
  );
}