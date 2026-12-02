export type NavLink = {
  label: string;
  href: string;
};

export type NavItem = NavLink & {
  children?: NavLink[];
};

export type SiteContact = {
  phone: string;
  email: string;
  address: string;
};
