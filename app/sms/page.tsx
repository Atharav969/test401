"use client";
import Header from "@/components/Header";
import { useState } from "react";
import { motion } from "framer-motion";

export default function SMS() {
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/HELP\s+\w+\s+[-+\d.]+,\s*[-+\d.]+/i.test(message)) {
      setFeedback("Invalid format. Use: HELP [SERVICE] [LAT],[LONG]");
    } else {
      setFeedback("SMS simulated! Our system will process the SOS request.");
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--brand-secondary,#f7f9fc)]">
      <Header />
      <main className="flex flex-1 items-center justify-center py-12 sm:py-16 lg:py-20">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md px-4">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="text-center">
              <svg className="mx-auto h-12 w-12 text-[var(--primary-color)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <h1 className="mt-4 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">Simulate SMS Support</h1>
              <p className="mt-2 text-sm text-gray-600">Enter a message below to simulate an SOS request.</p>
            </div>
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div>
                <label htmlFor="sms-input" className="sr-only">SMS Message</label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <svg className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
                    </svg>
                  </span>
                  <input id="sms-input" value={message} onChange={(e)=>setMessage(e.target.value)} placeholder="e.g., HELP FUEL 19.1,73.5" required className="block w-full rounded-md border-gray-300 pl-10 pr-3 py-3 text-base text-gray-900 placeholder-gray-500 shadow-sm focus:border-[var(--primary-color)] focus:ring-[var(--primary-color)] sm:text-sm" />
                </div>
                <p className="mt-2 text-xs text-gray-500">Format: <code className="font-mono bg-gray-100 p-1 rounded-sm">HELP [SERVICE] [LAT],[LONG]</code></p>
              </div>
              <button className="flex w-full justify-center rounded-md bg-[var(--primary-color)] px-4 py-3 text-white hover:bg-opacity-90">Simulate</button>
              {feedback && <p className="text-sm text-center text-gray-700">{feedback}</p>}
            </form>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
