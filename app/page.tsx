"use client";
import Header from "@/components/Header";
import AnimatedSection from "@/components/AnimatedSection";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative">
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="flex min-h-[480px] flex-col items-center justify-center gap-8 rounded-xl bg-cover bg-center bg-no-repeat p-8 text-center text-white"
              style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.2), rgba(0,0,0,.5)), url(https://lh3.googleusercontent.com/aida-public/AB6AXuAiZKH9aGtdlb01PEppKASpUiFVgx8VC7nMQddulBJimwkWVqC18BcCqCy5WFKTTA59SUDrLADKdGO0RW18hhglbEd0U_J2_jgiUQELJtG2ypbOw1-nysEDxwkTV233xrwzeU5Y5m_5C8HBw6JR4HRSN3dQ9Grrhuj3wAXP7lCCwrVubzp6VflMMYpcxA6nh1VDuUbZG_M4JZXzuCtJEsNLzvlH_zV6G3jvMO1q6dVqcZOPb-HRzDyt1xYhjrV_9LPLcmWsNbHL13M)` }}
            >
              <h1 className="text-4xl font-black leading-tight tracking-tighter md:text-6xl">
                Smart Vehicle Rescue + Rural Job Platform
              </h1>
              <p className="max-w-3xl text-lg font-light leading-relaxed">
                Connecting users in distress with local service providers in both rural and urban areas of India. Seamless, reliable, and empowering.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-4">
                <Link href="/role-selecter-login" className="flex h-12 min-w-[120px] items-center justify-center overflow-hidden rounded-md px-6 text-base font-bold bg-[var(--primary-color)] text-white hover:bg-opacity-90">
                  Get Started
                </Link>
                <a href="#how-it-works" className="flex h-12 min-w-[120px] items-center justify-center overflow-hidden rounded-md px-6 text-base font-bold bg-white/20 text-white backdrop-blur-sm hover:bg-white/30">
                  Learn More
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* How it works */}
        <AnimatedSection>
          <section id="how-it-works" className="py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">How It Works</h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg text-[var(--text-light)]">
                  A simple three-step process to get you the help you need, fast.
                </p>
              </div>
              <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
                {[
                  { title: "1. Locate", desc: "Share your location to find nearby service providers instantly.", icon: (
                    <svg viewBox="0 0 256 256" className="h-8 w-8" fill="currentColor"><path d="M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z"/></svg>
                  ) },
                  { title: "2. Connect", desc: "Choose a provider and connect with them directly through the app.", icon: (
                    <svg viewBox="0 0 256 256" className="h-8 w-8" fill="currentColor"><path d="M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z"/></svg>
                  ) },
                  { title: "3. Resolve", desc: "Get your issue resolved quickly and pay securely through the platform.", icon: (
                    <svg viewBox="0 0 256 256" className="h-8 w-8" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>
                  ) },
                ].map((card, i) => (
                  <motion.div whileHover={{ y: -6 }} key={card.title} className="flex flex-col items-center gap-4 rounded-xl bg-white p-8 text-center shadow-lg">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--secondary-color)] text-[var(--primary-color)]">
                      {card.icon}
                    </div>
                    <h3 className="text-xl font-bold">{card.title}</h3>
                    <p className="text-[var(--text-light)]">{card.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* Benefits */}
        <AnimatedSection>
          <section id="benefits" className="bg-white py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="lg:text-center">
                <h2 className="text-base font-semibold uppercase tracking-wider text-[var(--primary-color)]">Benefits</h2>
                <p className="mt-2 text-3xl font-bold leading-8 tracking-tight sm:text-4xl">A Platform for Everyone</p>
                <p className="mt-4 max-w-2xl text-xl text-[var(--text-light)] lg:mx-auto">
                  Discover the advantages for every user of the MySANmarg ecosystem.
                </p>
              </div>
              <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
                {[
                  { title: "For Users", desc: "Quick access to nearby service providers, transparent pricing, and real-time tracking for peace of mind." },
                  { title: "For Service Providers", desc: "Increased visibility, direct customer connections, and efficient job management to grow your business." },
                  { title: "For Admins", desc: "Centralized platform management, data-driven insights, and tools to ensure service quality and user safety." },
                ].map((b, i) => (
                  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} key={b.title} className="flex flex-col gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--primary-color)] text-white">
                      <svg viewBox="0 0 256 256" className="h-7 w-7" fill="currentColor"><path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/></svg>
                    </div>
                    <h3 className="text-xl font-bold">{b.title}</h3>
                    <p className="text-[var(--text-light)]">{b.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* Technology */}
        <AnimatedSection>
          <section id="technology" className="py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Powered by Modern Technology</h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-[var(--text-light)]">
                We use a robust and scalable tech stack to deliver a seamless experience.
              </p>
            </div>
          </section>
        </AnimatedSection>
      </main>

      <footer id="contact" className="mt-16 border-t bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[var(--text-light)]">© {new Date().getFullYear()} MySANmarg</p>
            <a href="mailto:contact@mysanmarg.com" className="text-sm text-[var(--primary-color)] hover:underline">contact@mysanmarg.com</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
