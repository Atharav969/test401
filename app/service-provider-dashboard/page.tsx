"use client";
import Sidebar from "@/components/Sidebar";
import { motion } from "framer-motion";

export default function ServiceProviderDashboard() {
  return (
    <div className="bg-gray-50 font-sans min-h-screen">
      <div className="flex h-full">
        <Sidebar title="Provider Panel" />
        <main className="flex-1 p-8">
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Provider Dashboard</h1>
            <p className="text-gray-600">Manage your jobs, availability, and earnings.</p>
          </header>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="col-span-1 rounded-lg border bg-white p-6 shadow-sm lg:col-span-2">
              <h2 className="text-lg font-semibold">Nearby Requests</h2>
              <p className="mt-2 text-sm text-gray-600">Incoming requests will appear here.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="col-span-1 rounded-lg border bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold">Earnings</h2>
              <p className="mt-2 text-sm text-gray-600">This week: ₹ 12,300</p>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}
