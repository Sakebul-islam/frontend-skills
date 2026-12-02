import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

// Global CSS — imported here only, in this order (vendor → template SCSS)

// OPTION Bootstrap: keep this line when the project uses Bootstrap (default).
// No Bootstrap: delete it and enable `vendors/bootstrap-lite` in src/sass/style.scss.
import "bootstrap/dist/css/bootstrap.min.css";

// OPTION icon set for content icons (chrome icons are components in src/icons) — keep ONE:
import "@fortawesome/fontawesome-free/css/all.min.css"; // Font Awesome Free: <i className="fa-solid fa-…" />
// import "remixicon/fonts/remixicon.css";              // Remix Icon: <i className="ri-…" />
// Lucide: no CSS — import { ArrowRight } from "lucide-react" in components

import "swiper/css/bundle";
import "lenis/dist/lenis.css";

import "@/sass/style.scss";

import { Toaster } from "react-hot-toast";
import AppProviders from "@/context/AppProviders";
import BackToTop from "@/components/common/BackToTop";
import VideoModal from "@/components/common/VideoModal";

// next/font sets these CSS variables on <html>; _variables.scss maps the role aliases to them
const geist = Geist({
  variable: "--ff-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--ff-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Ledgerly – Bookkeeping SaaS Next.js Template",
    template: "%s | Ledgerly",
  },
  description: "Ledgerly is a Next.js template for bookkeeping and accounting software: a product landing demo with App Router, TypeScript, Sass, GSAP and Lenis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        <AppProviders>
          {children}
          <BackToTop />
          <VideoModal />
          <Toaster position="top-right" />
        </AppProviders>
      </body>
    </html>
  );
}
