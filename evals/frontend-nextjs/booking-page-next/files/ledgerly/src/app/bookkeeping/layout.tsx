import type { Metadata } from "next";
import Preloader from "@/components/common/Preloader";
import Header from "@/components/bookkeeping/Header";
import Footer from "@/components/bookkeeping/Footer";
import preloaderLogo from "@/assets/images/preloader.svg";

// A nested layout must repeat title.template, or its pages lose the "| Name" suffix.
export const metadata: Metadata = {
  title: { default: "Bookkeeping software for small businesses", template: "%s | Ledgerly" },
  description: "Bank feeds, receipt matching and month-end close for small businesses and their accountants.",
};

// Demo layout: theme wrapper class (scopes the palette in _variables.scss), skip link,
// preloader, header, page, footer. Rename the folder and class to the concept slug.
export default function BookkeepingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bookkeeping">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Preloader logo={preloaderLogo} />
      <Header />
      {children}
      <Footer />
    </div>
  );
}
