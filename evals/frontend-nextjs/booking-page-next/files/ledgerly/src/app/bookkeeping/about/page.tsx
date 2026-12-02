import type { Metadata } from "next";
import Breadcrumb from "@/components/common/Breadcrumb";

export const metadata: Metadata = {
  title: "About",
  description: "How Ledgerly started: two accountants who were tired of chasing receipts every March.",
};

const AboutPage = () => (
  <main id="main">
    <Breadcrumb title="About us" activeLabel="About us" homeHref="/bookkeeping" />
    <section className="about section section-padding">
      <div className="container">
        <div className="section__header">
          <span className="sub-title fade-anim">Our story</span>
          <h2 className="title title-animation">Built by accountants who were tired of chasing receipts</h2>
        </div>
      </div>
    </section>
  </main>
);

export default AboutPage;
