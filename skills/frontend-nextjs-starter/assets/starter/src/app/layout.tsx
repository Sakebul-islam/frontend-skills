import type { Metadata } from "next";
import { Instrument_Sans, Newsreader } from "next/font/google";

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
const instrumentSans = Instrument_Sans({
  variable: "--ff-instrument-sans",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--ff-newsreader",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "__TEMPLATE_NAME__ – __TEMPLATE_TAGLINE__ Next.js Template",
    template: "%s | __TEMPLATE_NAME__",
  },
  description: "__META_DESCRIPTION__",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${instrumentSans.variable} ${newsreader.variable}`}>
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
