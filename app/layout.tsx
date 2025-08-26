import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MySANmarg",
  description: "Smart Vehicle Rescue + Rural Job Platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen text-[var(--text-dark)]">{children}</body>
    </html>
  );
}
