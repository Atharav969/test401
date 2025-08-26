"use client";
import Sidebar from "@/components/Sidebar";
import { motion } from "framer-motion";

export default function ConsumerDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <Sidebar title="MySANmarg User" />
        <main className="flex-1 p-8">
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
            <p className="text-gray-600">Welcome back! Here is your recent activity.</p>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-lg border bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold">Active Requests</h2>
              <p className="mt-2 text-gray-600 text-sm">You have no active requests.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-lg border bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold">History</h2>
              <ul className="mt-3 list-disc pl-5 text-sm text-gray-600">
                <li>Fuel assistance completed - Mumbai</li>
                <li>Tire puncture - Delhi</li>
              </ul>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}
