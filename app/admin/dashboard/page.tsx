"use client";

import AdminLayout from "@/components/admin/AdminLayout";

export default function DashboardPage() {
  return (
    <AdminLayout>

      <div>

        <h2 className="text-4xl font-bold text-[#082B5C]">

          Dashboard

        </h2>

        <p className="text-gray-500 mt-3">

          Welcome to the Nexora Academy Admin Panel.

        </p>

      </div>

    </AdminLayout>
  );
}