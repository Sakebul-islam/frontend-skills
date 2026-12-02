import Link from "next/link";
import Image from "next/image";
import { heroContent } from "@/content/bookkeeping/home";
import ArrowRight from "@/icons/ArrowRight";

/** Server component: markup + hook classes only; AnimationProvider animates it. */
const Hero = () => {
  const { subTitle, title, description, primaryCta, secondaryCta, image } = heroContent;

  return (
    <section className="hero section">
      <div className="container">
        <div className="hero__wrapper">
          <div className="hero__content">
            <div className="section__header">
              <span className="sub-title fade-anim" data-on-scroll="0">
                {subTitle}
              </span>
              <h1 className="title title-animation" data-on-scroll="0" data-delay="0.1">
                {title}
              </h1>
            </div>
            <p className="desc fade-anim" data-on-scroll="0" data-delay="0.3">
              {description}
            </p>
            <div className="actions fade-anim" data-on-scroll="0" data-delay="0.45">
              <Link href={primaryCta.href} className="common-btn">
                <span className="btn-text">{primaryCta.label}</span>
                <span className="btn-icon" aria-hidden="true">
                  <ArrowRight width={14} height={14} />
                  <ArrowRight width={14} height={14} />
                </span>
              </Link>
              <Link href={secondaryCta.href} className="common-btn v2">
                <span className="btn-text">{secondaryCta.label}</span>
              </Link>
            </div>
          </div>

          <div className="hero__visual fade-anim" data-on-scroll="0" data-delay="0.2" data-offset="24">
            <div className="img-frame">
              <Image src={image.src} alt={image.alt} priority sizes="(min-width: 992px) 55vw, 100vw" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
