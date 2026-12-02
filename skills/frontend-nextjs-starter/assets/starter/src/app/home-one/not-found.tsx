import Link from "next/link";

const HomeOneNotFound = () => (
  <main id="main">
    <section className="error section section-padding">
      <div className="container">
        <div className="section__header text-center">
          <span className="sub-title">Error 404</span>
          <h1 className="title">__NOT_FOUND_HEADLINE__</h1>
          <p className="desc">The link may be old or mistyped. Head back to the home page.</p>
        </div>
        <div className="text-center row-margin-top">
          <Link href="/home-one" className="common-btn">
            <span className="btn-text">Back to home</span>
          </Link>
        </div>
      </div>
    </section>
  </main>
);

export default HomeOneNotFound;
