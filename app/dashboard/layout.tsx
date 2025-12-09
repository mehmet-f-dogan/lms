"use client";

import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Navbar */}
      <nav className="w-full bg-white border-b shadow-sm px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Dashboard</h1>

        <Link
          href="/logout"
          className="text-red-600 hover:text-red-700 font-medium transition"
        >
          Log Out
        </Link>
      </nav>

      {/* Page Content */}
      <main className="p-6">{children}</main>
    </div>
  );
}
