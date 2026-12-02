import Hero from "@/components/bookkeeping/Hero";

// Pages only compose sections inside <main>; each section is its own component + content file.
const BookkeepingPage = () => (
  <main id="main">
    <Hero />
  </main>
);

export default BookkeepingPage;
