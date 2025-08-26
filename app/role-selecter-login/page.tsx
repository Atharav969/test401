"use client";
import Header from "@/components/Header";
import { motion } from "framer-motion";
import Link from "next/link";

export default function RoleSelector() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">Join Our Network</h2>
            <p className="mt-4 text-lg text-gray-600">Select your role to get started. Are you here to offer help or to find it?</p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {[
              { title: "Are you a Service Provider?", desc: "Sign up to offer your services and connect with users in need.", href: "/service-provider-dashboard" },
              { title: "Are you a Consumer?", desc: "Find trusted providers near you and get help fast.", href: "/user-dashboard-provider" },
            ].map((card) => (
              <motion.div key={card.title} whileHover={{ scale: 1.02 }} className="flex flex-col rounded-lg shadow-lg overflow-hidden">
                <div className="flex-shrink-0 bg-[var(--secondary-color)] flex items-center justify-center py-10">
                  <svg className="h-16 w-16 text-[var(--primary-color)]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M12 6V4m0 16v-2M4 12H2m16 0h2M6.34 6.34l-1.41-1.41m12.72 12.72l-1.41-1.41M6.34 17.66l-1.41 1.41m12.72-12.72l-1.41 1.41" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="flex-1 bg-white p-6 flex flex-col justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900">{card.title}</h3>
                    <p className="mt-3 text-base text-gray-600">{card.desc}</p>
                  </div>
                  <div className="mt-6">
                    <Link href={card.href} className="w-full inline-flex items-center justify-center rounded-md bg-[var(--primary-color)] px-6 py-3 text-white hover:bg-opacity-90">
                      Continue
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
