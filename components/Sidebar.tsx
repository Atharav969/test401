"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Sidebar({ title = "MySANmarg Admin" }: { title?: string }) {
  return (
    <aside className="sticky top-0 h-screen w-64 border-r border-gray-200 bg-white p-4 flex flex-col justify-between">
      <div className="flex flex-col gap-8">
        <Link href="/" className="text-xl font-bold text-gray-800 px-2">{title}</Link>
        <nav className="flex flex-col gap-2">
          <Link className="flex items-center gap-3 rounded-md bg-primary-50 px-3 py-2 text-primary-700" href="#">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="text-sm font-medium">Dashboard</span>
          </Link>
          <Link className="flex items-center gap-3 rounded-md px-3 py-2 text-gray-600 hover:bg-gray-100" href="#">
            <span className="material-symbols-outlined">list_alt</span>
            <span className="text-sm font-medium">Requests</span>
          </Link>
          <Link className="flex items-center gap-3 rounded-md px-3 py-2 text-gray-600 hover:bg-gray-100" href="#">
            <span className="material-symbols-outlined">group</span>
            <span className="text-sm font-medium">Providers</span>
          </Link>
          <Link className="flex items-center gap-3 rounded-md px-3 py-2 text-gray-600 hover:bg-gray-100" href="#">
            <span className="material-symbols-outlined">campaign</span>
            <span className="text-sm font-medium">Feedback</span>
          </Link>
        </nav>
      </div>
      <div className="flex flex-col gap-2">
        <Link className="flex items-center gap-3 rounded-md px-3 py-2 text-gray-600 hover:bg-gray-100" href="#">
          <span className="material-symbols-outlined">settings</span>
          <span className="text-sm font-medium">Settings</span>
        </Link>
        <Link className="flex items-center gap-3 rounded-md px-3 py-2 text-gray-600 hover:bg-gray-100" href="#">
          <span className="material-symbols-outlined">logout</span>
          <span className="text-sm font-medium">Logout</span>
        </Link>
      </div>
    </aside>
  );
}
