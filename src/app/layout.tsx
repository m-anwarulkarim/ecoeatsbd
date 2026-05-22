import type { Metadata } from "next";
import { Geist, Geist_Mono, Hind_Siliguri } from "next/font/google";

import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

const hindSiliguri = Hind_Siliguri({
  variable: "--font-bangla",
  subsets: ["bengali"],
  weight: ["300", "400", "500", "600", "700"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Peace Intn’l Online Islamic School",
    template: "%s | Peace Intn’l Online Islamic School",
  },
  description:
    "Peace Intn’l Online Islamic School offers online Islamic, Quran, Hifz, Spoken English, Nasheed, Bangla recitation and presentation courses for children worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      suppressHydrationWarning
      className={`
        ${geistSans.variable}
        ${geistMono.variable}
        ${hindSiliguri.variable}
        scroll-smooth
      `}
    >
      <body className="min-h-screen overflow-x-hidden bg-[#eef6ff] text-slate-900 antialiased">
        {/* PREMIUM SOFT BACKGROUND */}
        <div className="fixed inset-0 -z-50 overflow-hidden">
          {/* Main Gradient */}
          <div
            className="
              absolute inset-0
              bg-gradient-to-br
              from-sky-100
              via-white
              to-blue-100
            "
          />

          {/* Top Blur */}
          <div
            className="
              absolute
              -top-32
              left-[-10%]
              h-[420px]
              w-[420px]
              rounded-full
              bg-sky-300/30
              blur-3xl
            "
          />

          {/* Right Blur */}
          <div
            className="
              absolute
              top-[20%]
              right-[-10%]
              h-[450px]
              w-[450px]
              rounded-full
              bg-blue-300/25
              blur-3xl
            "
          />

          {/* Bottom Blur */}
          <div
            className="
              absolute
              bottom-[-120px]
              left-1/2
              h-[400px]
              w-[400px]
              -translate-x-1/2
              rounded-full
              bg-cyan-200/30
              blur-3xl
            "
          />

          {/* Soft Grid Effect */}
          <div
            className="
              absolute inset-0
              opacity-[0.03]
              [background-image:linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)]
              [background-size:60px_60px]
            "
          />
        </div>

        {/* WEBSITE CONTENT */}
        <div className="relative z-10">
          <main>
            <Navbar />
            {children}
            <Footer />
          </main>
        </div>
      </body>
    </html>
  );
}
