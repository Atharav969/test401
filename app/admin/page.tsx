"use client";
import Sidebar from "@/components/Sidebar";
import { motion } from "framer-motion";

export default function AdminDashboard() {
  return (
    <div className="bg-gray-50 font-sans min-h-screen">
      <div className="flex h-full">
        <Sidebar />
        <main className="flex-1 p-8">
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
            <p className="text-gray-600">Monitor requests, providers, and platform health.</p>
          </header>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="col-span-1 rounded-lg border bg-white p-6 shadow-sm lg:col-span-2">
              <h2 className="text-lg font-semibold">Live Requests</h2>
              <p className="mt-2 text-sm text-gray-600">A table of live requests would be rendered here.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="col-span-1 rounded-lg border bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold">Active SOS Map</h2>
              <div className="mt-3 aspect-video w-full rounded-md bg-gray-100" />
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}
