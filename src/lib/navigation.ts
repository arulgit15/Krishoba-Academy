export interface PrimaryNavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV_ITEMS: readonly PrimaryNavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Courses", href: "/courses/" },
  { label: "Faculty", href: "/faculty/" },
  { label: "Achievements", href: "/achievements/" },
  { label: "Job Updates", href: "/jobs/" },
  { label: "Contact", href: "/contact/" },
];
