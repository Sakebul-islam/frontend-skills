import type { Metadata } from "next";
import Preloader from "@/components/common/Preloader";
import Header from "@/components/home-one/Header";
import Footer from "@/components/home-one/Footer";
import preloaderLogo from "@/assets/images/preloader.svg";

// A nested layout must repeat title.template, or its pages lose the "| Name" suffix.
// __DEMO_TITLE__ must NOT contain the brand name: the root template already wraps it ("<title> | Name").
export const metadata: Metadata = {
  title: { default: "__DEMO_TITLE__", template: "%s | __TEMPLATE_NAME__" },
  description: "__DEMO_DESCRIPTION__",
};

// Demo layout: theme wrapper class (scopes the palette in _variables.scss), skip link,
// preloader, header, page, footer. Rename the folder and class to the concept slug.
export default function HomeOneLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="home-one">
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
