import type { Metadata } from "next";
import Breadcrumb from "@/components/common/Breadcrumb";

export const metadata: Metadata = {
  title: "About",
  description: "__ABOUT_DESCRIPTION__",
};

const AboutPage = () => (
  <main id="main">
    <Breadcrumb title="About us" activeLabel="About us" homeHref="/home-one" />
    <section className="about section section-padding">
      <div className="container">
        <div className="section__header">
          <span className="sub-title fade-anim">Our story</span>
          <h2 className="title title-animation">__ABOUT_HEADLINE__</h2>
        </div>
      </div>
    </section>
  </main>
);

export default AboutPage;
