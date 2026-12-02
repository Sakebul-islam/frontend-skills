import Link from "next/link";
import Image from "next/image";
import { footerLinks, siteContact } from "@/content/common/navigation";
import logo from "@/assets/images/logo.svg";
import InstagramIcon from "@/icons/InstagramIcon";
import FacebookIcon from "@/icons/FacebookIcon";
import XIcon from "@/icons/XIcon";

const Footer = () => (
  <footer className="footer-one section section-padding-top">
    <div className="container">
      <div className="footer-one__main-wrapper">
        <div className="main-info fade-anim">
          <Link href="/bookkeeping" className="logo">
            <Image src={logo} alt="Ledgerly" />
          </Link>
          <p className="info">Online bookkeeping for small businesses and the accountants who look after them. Bank feeds, receipts and month-end close in one ledger.</p>
        </div>
        <div className="links-area">
          {footerLinks.map((group, index) => (
            <div className="links-group fade-anim" data-delay={(index + 1) * 0.1} key={group.title}>
              <h6 className="link-title">{group.title}</h6>
              <ul className="link-list">
                {group.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="links-group fade-anim" data-delay={(footerLinks.length + 1) * 0.1}>
            <h6 className="link-title">Contact</h6>
            <ul className="link-list">
              <li>{siteContact.address}</li>
              <li>
                <a href={`tel:${siteContact.phone.replace(/[^\d+]/g, "")}`}>{siteContact.phone}</a>
              </li>
              <li>
                <a href={`mailto:${siteContact.email}`}>{siteContact.email}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div className="footer-one__bottom">
      <div className="container">
        <div className="footer-one__bottom-content">
          <p>
            &copy; {new Date().getFullYear()} Ledgerly. All rights reserved.
          </p>
          <div className="socials">
            <a href="#" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href="#" aria-label="Facebook">
              <FacebookIcon />
            </a>
            <a href="#" aria-label="X">
              <XIcon size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
