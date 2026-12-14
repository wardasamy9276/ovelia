
export type Language = "ar" | "en";

export interface TranslatedText {
  ar: string;
  en: string;
}

export interface FooterLink {
  ar: string;
  en: string;
  href: string;
}

export interface FooterGroup {
  title: TranslatedText;
  links: FooterLink[];
}

export interface SocialLink {
  name: string;
  icon: string;
  color: string;
  href?: string;
}
