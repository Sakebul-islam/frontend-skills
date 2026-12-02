import Link from "next/link";
import type { StaticImageData } from "next/image";

type Props = {
  title: string;
  activeLabel: string;
  homeHref: string;
  bg?: StaticImageData;
};

/** Inner-page header: the page <h1> lives here (layout/_breadcrumb.scss). */
const Breadcrumb = ({ title, activeLabel, homeHref, bg }: Props) => (
  <section
    className={`breadcrumb__area${bg ? " background-image" : ""}`}
    style={bg ? { backgroundImage: `url(${bg.src})` } : undefined}
  >
    <div className="container">
      <div className="row">
        <div className="col-12">
          <div className="breadcrumb__content">
            <h1 className="title title-animation" data-on-scroll="0">
              {title}
            </h1>
            <nav aria-label="breadcrumb" className="fade-anim" data-on-scroll="0" data-delay="0.2">
              <ol className="breadcrumb">
                <li className="breadcrumb-item">
                  <Link href={homeHref}>Home</Link>
                </li>
                <li className="breadcrumb-item active" aria-current="page">
                  {activeLabel}
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Breadcrumb;
