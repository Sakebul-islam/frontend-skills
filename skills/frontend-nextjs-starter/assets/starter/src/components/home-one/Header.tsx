"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import MobileMenu from "@/components/common/MobileMenu";
import { useMobileMenu } from "@/context/MobileMenuContext";
import { navItems, siteContact } from "@/content/common/navigation";
import logo from "@/assets/images/logo.svg";
import ChevronDownIcon from "@/icons/ChevronDownIcon";
import MenuIcon from "@/icons/MenuIcon";

type HeaderState = "" | "sticky" | "transformed";

/**
 * header.header-common.header-common__style-one (layout/_header.scss).
 * .sticky when scrolling up past 400px, .transformed (hidden) while scrolling down.
 */
const Header = () => {
  const pathname = usePathname();
  const { isOpen, openMenu } = useMobileMenu();
  const [state, setState] = useState<HeaderState>("");

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const current = window.scrollY;
      const next: HeaderState = current <= 400 ? "" : current > last ? "transformed" : "sticky";
      setState((prev) => (prev === next ? prev : next));
      last = current;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string, children?: { href: string }[]) =>
    pathname === href || Boolean(children?.some((child) => child.href === pathname));

  return (
    <>
      <header className={`header-common header-common__style-one${state ? ` ${state}` : ""}`}>
        <div className="container">
          <div className="header-common__wrapper">
            <Link href="/home-one" className="logo">
              <Image src={logo} alt="__TEMPLATE_NAME__" priority />
            </Link>

            <nav className="mainmenu d-none d-lg-block" aria-label="Main">
              <ul>
                {navItems.map((item) => (
                  <li
                    key={item.label}
                    className={[item.children ? "has-dropdown" : "", isActive(item.href, item.children) ? "active" : ""]
                      .filter(Boolean)
                      .join(" ") || undefined}
                  >
                    <Link href={item.href}>
                      {item.label}
                      {item.children && <ChevronDownIcon size={14} className="icon" />}
                    </Link>
                    {item.children && (
                      <ul className="submenu">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link href={child.href}>{child.label}</Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="header-common__right">
              <Link href="/home-one/contact" className="common-btn btn-sm d-none d-sm-inline-flex">
                <span className="btn-text">__PRIMARY_CTA__</span>
              </Link>
              <button
                className="header__right-hamburger d-lg-none"
                type="button"
                aria-label="Open menu"
                aria-expanded={isOpen}
                onClick={openMenu}
              >
                <MenuIcon size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>
      <MobileMenu logo={logo} logoAlt="__TEMPLATE_NAME__" items={navItems} contact={siteContact} />
    </>
  );
};

export default Header;
