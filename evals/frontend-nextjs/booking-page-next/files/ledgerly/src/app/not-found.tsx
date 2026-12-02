import Link from "next/link";

const NotFound = () => (
  <main id="main">
    <section className="error section section-padding">
      <div className="container">
        <div className="section__header text-center">
          <span className="sub-title">Error 404</span>
          <h1 className="title">Page not found</h1>
        </div>
        <div className="text-center row-margin-top">
          <Link href="/" className="common-btn">
            <span className="btn-text">Back to home</span>
          </Link>
        </div>
      </div>
    </section>
  </main>
);

export default NotFound;
