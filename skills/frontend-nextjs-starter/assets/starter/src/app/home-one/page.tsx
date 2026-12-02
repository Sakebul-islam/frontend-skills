import Hero from "@/components/home-one/Hero";

// Pages only compose sections inside <main>; each section is its own component + content file.
const HomeOnePage = () => (
  <main id="main">
    <Hero />
  </main>
);

export default HomeOnePage;
