
export type Language = "ar" | "en";

export type MenuItem = {
  ar: string;
  en: string;
};

export type Menu = {
  title: MenuItem;
  href: string;
  items: MenuItem[];
};