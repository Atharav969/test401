"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-[#e7edf4] bg-white/80 px-4 py-3 shadow-sm backdrop-blur-md sm:px-6 lg:px-10">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3">
        <svg className="h-8 w-8 text-[var(--primary-color)]" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 6H42L36 24L42 42H6L12 24L6 6Z" fill="currentColor" />
        </svg>
        <Link href="/" className="text-xl font-bold leading-tight tracking-tighter">MySANmarg</Link>
      </motion.div>
      <nav className="hidden items-center gap-6 md:flex">
        <Link className="text-sm font-medium text-[var(--text-light)] hover:text-[var(--primary-color)]" href="/#how-it-works">How it works</Link>
        <Link className="text-sm font-medium text-[var(--text-light)] hover:text-[var(--primary-color)]" href="/#benefits">Benefits</Link>
        <Link className="text-sm font-medium text-[var(--text-light)] hover:text-[var(--primary-color)]" href="/#technology">Technology</Link>
        <Link className="text-sm font-medium text-[var(--text-light)] hover:text-[var(--primary-color)]" href="/#contact">Contact</Link>
      </nav>
      <div className="flex items-center gap-2">
        <Link href="/role-selecter-login" className="flex h-10 min-w-[84px] items-center justify-center overflow-hidden rounded-md px-4 text-sm font-bold secondary-button">
          <span className="truncate">Login</span>
        </Link>
        <Link href="/role-selecter-login" className="flex h-10 min-w-[84px] items-center justify-center overflow-hidden rounded-md px-4 text-sm font-bold bg-[var(--primary-color)] text-white hover:bg-opacity-90">
          <span className="truncate">Sign Up</span>
        </Link>
      </div>
    </header>
  );
}
