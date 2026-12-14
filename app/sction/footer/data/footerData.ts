/**
 * footerData — بيانات الفوتر
 * فيها أعمدة الروابط وأيقونات التواصل، منفصلة عن الشكل عشان
 * تعدّل الروابط من مكان واحد.
 */

import type { FooterGroup, SocialLink } from "../types";

export const footerGroups: FooterGroup[] = [
  {
    title: { ar: "روابط سريعة", en: "Quick Links" },
    links: [
      { ar: "الرئيسية", en: "Home", href: "/" },
      { ar: "من نحن", en: "About Us", href: "/about" },
      { ar: "الخدمات", en: "Services", href: "/services" },
      { ar: "المدونة", en: "Blog", href: "/blog" },
      { ar: "اتصل بنا", en: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: { ar: "منتجات التجميل", en: "Beauty Products" },
    links: [
      { ar: "العدسات اللاصقة", en: "Contact Lenses", href: "/beauty" },
      { ar: "الرموش الصناعية", en: "False Eyelashes", href: "/eyes" },
      { ar: "الماسكارا", en: "Mascara", href: "/beauty" },
      { ar: "الآيلاينر", en: "Eyeliner", href: "/eyes" },
      { ar: "أحمر الشفاه", en: "Lipstick", href: "/makeup" },
      { ar: "الفاونديشن", en: "Foundation", href: "/makeup" },
      { ar: "العناية بالبشرة", en: "Skincare", href: "/skincare" },
    ],
  },
  {
    title: { ar: "التقنيات", en: "Technologies" },
    links: [
      { ar: "الذكاء الاصطناعي", en: "Artificial Intelligence", href: "/technologies" },
      { ar: "الواقع المعزز", en: "Augmented Reality", href: "/gate/ar-tools" },
      { ar: "تجربة المكياج", en: "Virtual Makeup", href: "/makeup" },
      { ar: "تجربة العدسات", en: "Lens Try-On", href: "/eyes" },
      { ar: "تحليل البشرة", en: "Skin Analysis", href: "/skincare" },
      { ar: "تحليل الوجه", en: "Face Analysis", href: "/gate/ai-tech" },
    ],
  },
  {
    title: { ar: "الحلول والخدمات", en: "Solutions & Services" },
    links: [
      { ar: "حلول التجميل", en: "Beauty Solutions", href: "/solutions" },
      { ar: "حلول المتاجر", en: "Store Solutions", href: "/solutions" },
      { ar: "الباقات", en: "Packages", href: "/packages" },
      { ar: "الخدمات الرقمية", en: "Digital Services", href: "/services" },
      { ar: "الدعم الفني", en: "Technical Support", href: "/support" },
      { ar: "الأسئلة الشائعة", en: "FAQ", href: "/faq" },
    ],
  },
];

export const socialLinks: SocialLink[] = [
  { name: "Facebook", icon: "f", color: "hover:text-blue-500" },
  { name: "YouTube", icon: "▶", color: "hover:text-red-500" },
  { name: "X", icon: "𝕏", color: "hover:text-white" },
  { name: "TikTok", icon: "♪", color: "hover:text-pink-400" },
  { name: "Instagram", icon: "◎", color: "hover:text-pink-500" },
  { name: "LinkedIn", icon: "in", color: "hover:text-blue-400" },
];