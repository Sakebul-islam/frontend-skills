import type { Metadata } from "next";
import Breadcrumb from "@/components/common/Breadcrumb";
import BookingForm from "@/components/common/form/BookingForm";
import { bookingFormContent } from "@/content/home-one/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: bookingFormContent.description,
};

const ContactPage = () => (
  <main id="main">
    <Breadcrumb title="Contact" activeLabel="Contact" homeHref="/home-one" />
    <section className="contact section section-padding">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-5">
            <div className="section__header">
              <span className="sub-title fade-anim">{bookingFormContent.subTitle}</span>
              <h2 className="title title-animation">{bookingFormContent.title}</h2>
              <p className="desc fade-anim" data-delay="0.15">
                {bookingFormContent.description}
              </p>
            </div>
          </div>
          <div className="col-lg-7 fade-anim" data-delay="0.1">
            <BookingForm content={bookingFormContent} />
          </div>
        </div>
      </div>
    </section>
  </main>
);

export default ContactPage;
