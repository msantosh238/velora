// app/layout.tsx
import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Providers } from "./providers";
import { AuthSync } from "@/components/AuthSync";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Trailhead - Premium Outdoor Gear",
  description: "Gear built to leave the pavement",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSans.variable} h-full antialiased`}>
      <body className="min-h-full flex bg-[#edefea] flex-col">
        <Providers>
          <AuthSync /> {/* Syncs auth state to cookies */}
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
