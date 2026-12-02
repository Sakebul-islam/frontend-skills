"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { usePathname } from "next/navigation";
import { useMobileMenu } from "@/context/MobileMenuContext";
import { getLenis } from "@/lib/lenis";
import type { NavItem } from "@/types/common/navigation";
import CloseIcon from "@/icons/CloseIcon";
import PlusIcon from "@/icons/PlusIcon";
import MinusIcon from "@/icons/MinusIcon";
import PhoneIcon from "@/icons/PhoneIcon";
import MailIcon from "@/icons/MailIcon";

type Props = {
  logo: StaticImageData;
  logoAlt: string;
  items: NavItem[];
  contact: { phone: string; email: string };
};

/**
 * House .hamburger-area drawer (layout/_mobile-menu.scss) with a React accordion in place of
 * jQuery meanmenu. Closes on route change, backdrop click and Esc; stops Lenis while open.
 */
const MobileMenu = ({ logo, logoAlt, items, contact }: Props) => {
  const { isOpen, closeMenu } = useMobileMenu();
  const pathname = usePathname();
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [lastPath, setLastPath] = useState(pathname);

  // close on navigation (adjust state during render instead of an effect)
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpenKey(null);
    if (isOpen) closeMenu();
  }

  useEffect(() => {
    if (!isOpen) return;
    getLenis()?.stop();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      getLenis()?.start();
    };
  }, [isOpen, closeMenu]);

  return (
    <div className={`hamburger-area${isOpen ? " opened" : ""}`} data-lenis-prevent="">
      <div className="hamburger_bg" onClick={closeMenu} />
      <div className="hamburger_wrapper" role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!isOpen}>
        <div className="hamburger_top d-flex align-items-center justify-content-between">
          <div className="hamburger_logo">
            <Link href="/" className="mobile_logo">
              <Image src={logo} alt={logoAlt} />
            </Link>
          </div>
          <div className="hamburger_close">
            <button className="hamburger_close_btn" type="button" aria-label="Close menu" onClick={closeMenu}>
              <CloseIcon size={20} />
            </button>
          </div>
        </div>

        <nav className="hamburger_menu" aria-label="Mobile">
          <div className="mean-container">
            <div className="mean-nav">
              <ul>
                {items.map((item) => {
                  const expanded = openKey === item.label;
                  return (
                    <li key={item.label} className={item.children ? "has-dropdown" : undefined}>
                      <Link href={item.href}>{item.label}</Link>
                      {item.children && (
                        <>
                          <button
                            type="button"
                            className="mean-expand"
                            aria-expanded={expanded}
                            aria-label={`${expanded ? "Collapse" : "Expand"} ${item.label}`}
                            onClick={() => setOpenKey(expanded ? null : item.label)}
                          >
                            {expanded ? <MinusIcon size={12} /> : <PlusIcon size={12} />}
                          </button>
                          <div className={`mobile-submenu${expanded ? " is-open" : ""}`}>
                            <ul>
                              {item.children.map((child) => (
                                <li key={child.href}>
                                  <Link href={child.href}>{child.label}</Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </nav>

        <div className="hamburger-infos">
          <h4 className="hamburger-title">Contact</h4>
          <div className="contact-item">
            <span className="icon-box">
              <PhoneIcon size={16} />
            </span>
            <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}>{contact.phone}</a>
          </div>
          <div className="contact-item">
            <span className="icon-box">
              <MailIcon size={16} />
            </span>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
