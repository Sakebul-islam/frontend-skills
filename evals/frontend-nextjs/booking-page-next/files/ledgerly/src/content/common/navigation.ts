import type { NavItem, NavLink, SiteContact } from "@/types/common/navigation";

// One source for desktop nav, mobile menu and footer. Every href must be a real route.
export const navItems: NavItem[] = [
  {
    label: "Home",
    href: "/bookkeeping",
    children: [{ label: "Bookkeeping", href: "/bookkeeping" }],
  },
  { label: "About", href: "/bookkeeping/about" },
];

export const footerLinks: { title: string; links: NavLink[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/bookkeeping/about" },
      { label: "Home", href: "/bookkeeping" },
    ],
  },
];

export const siteContact: SiteContact = {
  phone: "+1 (555) 014-2233",
  email: "hello@ledgerly.example",
  address: "210 Market Street, Suite 400, Portland, OR 97204",
};
