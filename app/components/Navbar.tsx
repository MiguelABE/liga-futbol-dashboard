"use client";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />
        <main className="p-6">
          Dashboard OK ⚽
        </main>
      </div>
    </div>
  );
}
