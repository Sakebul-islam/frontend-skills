import type { NavItem, NavLink, SiteContact } from "@/types/common/navigation";

// One source for desktop nav, mobile menu and footer. Every href must be a real route.
export const navItems: NavItem[] = [
  {
    label: "Home",
    href: "/home-one",
    children: [{ label: "Home One", href: "/home-one" }],
  },
  { label: "About", href: "/home-one/about" },
  { label: "Contact", href: "/home-one/contact" },
];

export const footerLinks: { title: string; links: NavLink[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/home-one/about" },
      { label: "Contact", href: "/home-one/contact" },
      { label: "Home", href: "/home-one" },
    ],
  },
];

export const siteContact: SiteContact = {
  phone: "+1 (555) 014-2233",
  email: "hello@example.com",
  address: "__ADDRESS_LINE__",
};
