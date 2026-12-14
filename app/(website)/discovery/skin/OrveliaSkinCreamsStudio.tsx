"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Tag,
  CheckCircle2,
  Plus,
  Minus,
  Trash2,
  X,
  CreditCard,
  Sun,
  Moon,
  Palette,
  UserCheck,
  Search,
  Layers,
} from "lucide-react";

export type SkinCategorySlug =
  | "all"
  | "creams"
  | "serums"
  | "masks"
  | "cleansers"
  | "sunscreen";

export interface SkinShadeVariant {
  id: string;
  code: string;
  labelAr: string;
  labelEn: string;
  swatchHex: string;
  glowHex: string;
  extraPriceEgp?: number;
}

export interface SkinCareModelItem {
  id: number;
  sku: string;
  slug: string;
  category: Exclude<SkinCategorySlug, "all">;
  categoryAr: string;
  categoryEn: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  imageUrl: string;
  volumeMl: number;
  originalPriceEgp: number;
  discountPct: number;
  inStock: boolean;
  shades: SkinShadeVariant[];
}

export interface SkinCartLine {
  lineKey: string;
  model: SkinCareModelItem;
  shade: SkinShadeVariant;
  unitPriceEgp: number;
  qty: number;
}

const SKIN_CATEGORY_IMAGES: Record<Exclude<SkinCategorySlug, "all">, string> = {
  creams:
    "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80",
  serums:
    "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=900&q=80",
  masks:
    "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=900&q=80",
  cleansers:
    "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80",
  sunscreen:
    "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=80",
};

export const ORVELIA_SKIN_MODELS_30: SkinCareModelItem[] = [
  {
    id: 1,
    sku: "ORV-SK-101",
    slug: "24k-gold-hyaluronic-cream",
    category: "creams",
    categoryAr: "كريمات البشرة",
    categoryEn: "Face Creams",
    nameAr: "كريم الذهب والهيالورونيك المرطب",
    nameEn: "24K Gold & Hyaluronic Cream",
    descriptionAr:
      "ترطيب عميق يدوم 24 ساعة بلمسة ذهبية ناعمة تمنح البشرة مرونة ومظهراً ممتلئاً.",
    descriptionEn:
      "24-hour deep moisture with a soft golden finish for supple, plump skin.",
    imageUrl: SKIN_CATEGORY_IMAGES.creams,
    volumeMl: 50,
    originalPriceEgp: 950,
    discountPct: 20,
    inStock: true,
    shades: [
      { id: "sh-1a", code: "G01", labelAr: "ذهبي شامبين", labelEn: "Champagne Gold", swatchHex: "#CDA434", glowHex: "#FEF08A" },
      { id: "sh-1b", code: "G02", labelAr: "لؤلؤي شفاف", labelEn: "Clear Pearl", swatchHex: "#E2E8F0", glowHex: "#FFFFFF" },
      { id: "sh-1c", code: "G03", labelAr: "وردي ناعم", labelEn: "Soft Rose", swatchHex: "#F472B6", glowHex: "#FFE4E6" },
    ],
  },
  {
    id: 2,
    sku: "ORV-SK-102",
    slug: "ceramide-barrier-calm-cream",
    category: "creams",
    categoryAr: "كريمات البشرة",
    categoryEn: "Face Creams",
    nameAr: "كريم السيراميد لتهدئة البشرة",
    nameEn: "Ceramide Barrier Calm Cream",
    descriptionAr:
      "تركيبة مهدئة تساعد على تقوية حاجز البشرة وتقليل الإحساس بالجفاف.",
    descriptionEn:
      "Calming formula designed to reinforce the skin barrier and ease dryness.",
    imageUrl: SKIN_CATEGORY_IMAGES.creams,
    volumeMl: 50,
    originalPriceEgp: 880,
    discountPct: 15,
    inStock: true,
    shades: [
      { id: "sh-2a", code: "C01", labelAr: "زمردي مهدئ", labelEn: "Soothing Emerald", swatchHex: "#10B981", glowHex: "#A7F3D0" },
      { id: "sh-2b", code: "C02", labelAr: "حليبي نقي", labelEn: "Pure Milk", swatchHex: "#F8FAFC", glowHex: "#E0F2FE" },
    ],
  },
  {
    id: 3,
    sku: "ORV-SK-103",
    slug: "vitamin-c-radiance-serum",
    category: "serums",
    categoryAr: "سيرومات مركزة",
    categoryEn: "Targeted Serums",
    nameAr: "سيروم فيتامين سي والإشراقة",
    nameEn: "Vitamin C Radiance Serum",
    descriptionAr:
      "سيروم خفيف سريع الامتصاص يساعد على توحيد مظهر البشرة ومنحها إشراقة صافية.",
    descriptionEn:
      "Fast-absorbing serum formulated to brighten dullness and promote even tone.",
    imageUrl: SKIN_CATEGORY_IMAGES.serums,
    volumeMl: 30,
    originalPriceEgp: 790,
    discountPct: 25,
    inStock: true,
    shades: [
      { id: "sh-3a", code: "V01", labelAr: "عنبر مشرق", labelEn: "Bright Amber", swatchHex: "#F59E0B", glowHex: "#FEF3C7" },
      { id: "sh-3b", code: "V02", labelAr: "كراميل ذهبي", labelEn: "Golden Caramel", swatchHex: "#D97706", glowHex: "#FDE68A" },
    ],
  },
  {
    id: 4,
    sku: "ORV-SK-104",
    slug: "hyaluronic-aqua-plump-serum",
    category: "serums",
    categoryAr: "سيرومات مركزة",
    categoryEn: "Targeted Serums",
    nameAr: "سيروم الهيالورونيك للترطيب العميق",
    nameEn: "Hyaluronic Aqua Plump Serum",
    descriptionAr:
      "يعزز احتفاظ البشرة بالرطوبة ويتركها أكثر امتلاءً ومرونة طوال اليوم.",
    descriptionEn:
      "Boosts moisture retention for a plumper, smoother complexion all day.",
    imageUrl: SKIN_CATEGORY_IMAGES.serums,
    volumeMl: 30,
    originalPriceEgp: 740,
    discountPct: 15,
    inStock: true,
    shades: [
      { id: "sh-4a", code: "H01", labelAr: "أكوا كريستال", labelEn: "Aqua Crystal", swatchHex: "#38BDF8", glowHex: "#E0F2FE" },
      { id: "sh-4b", code: "H02", labelAr: "لؤلؤي ناعم", labelEn: "Soft Pearl", swatchHex: "#CBD5E1", glowHex: "#F8FAFC" },
    ],
  },
  {
    id: 5,
    sku: "ORV-SK-105",
    slug: "squalane-overnight-recovery-mask",
    category: "masks",
    categoryAr: "ماسكات وعناية ليلية",
    categoryEn: "Masks & Night Care",
    nameAr: "ماسك الليل الكريستالي بالسكوالين",
    nameEn: "Squalane Crystal Night Mask",
    descriptionAr:
      "ماسك ليلي مغذٍ يعمل أثناء النوم ليمنح البشرة ملمساً ناعماً ومظهراً منتعشاً.",
    descriptionEn:
      "Nourishing overnight mask that leaves skin feeling rested and supple by morning.",
    imageUrl: SKIN_CATEGORY_IMAGES.masks,
    volumeMl: 60,
    originalPriceEgp: 1050,
    discountPct: 20,
    inStock: true,
    shades: [
      { id: "sh-5a", code: "M01", labelAr: "أميثيست ليلي", labelEn: "Night Amethyst", swatchHex: "#A855F7", glowHex: "#F3E8FF" },
      { id: "sh-5b", code: "M02", labelAr: "زمرد ليلي", labelEn: "Night Emerald", swatchHex: "#059669", glowHex: "#D1FAE5" },
    ],
  },
  {
    id: 6,
    sku: "ORV-SK-106",
    slug: "rose-clay-detox-mask",
    category: "masks",
    categoryAr: "ماسكات وعناية ليلية",
    categoryEn: "Masks & Night Care",
    nameAr: "ماسك الطين والورد لتنقية البشرة",
    nameEn: "Rose Clay Purifying Mask",
    descriptionAr:
      "ينقي البشرة بلطف من الشوائب دون التسبب بجفاف بفضل لمسة الورد المهدئة.",
    descriptionEn:
      "Gently purifies impurities with a soothing rose finish that avoids dryness.",
    imageUrl: SKIN_CATEGORY_IMAGES.masks,
    volumeMl: 75,
    originalPriceEgp: 690,
    discountPct: 10,
    inStock: true,
    shades: [
      { id: "sh-6a", code: "R01", labelAr: "ورد مخملي", labelEn: "Velvet Rose", swatchHex: "#E11D48", glowHex: "#FFE4E6" },
      { id: "sh-6b", code: "R02", labelAr: "طين طبيعي", labelEn: "Natural Clay", swatchHex: "#D6A384", glowHex: "#FEF3C7" },
    ],
  },
  {
    id: 7,
    sku: "ORV-SK-107",
    slug: "velvet-enzyme-gentle-cleanser",
    category: "cleansers",
    categoryAr: "غسولات لطيفة",
    categoryEn: "Gentle Cleansers",
    nameAr: "غسول الإنزيمات والورد اللطيف",
    nameEn: "Velvet Enzyme Gentle Cleanser",
    descriptionAr:
      "ينظف البشرة بفعالية ولطف مع الحفاظ على توازنها الطبيعي وراحتها.",
    descriptionEn:
      "Cleanses thoroughly yet gently while preserving natural skin comfort.",
    imageUrl: SKIN_CATEGORY_IMAGES.cleansers,
    volumeMl: 150,
    originalPriceEgp: 580,
    discountPct: 15,
    inStock: true,
    shades: [
      { id: "sh-7a", code: "CL1", labelAr: "ندى وردي", labelEn: "Rose Dew", swatchHex: "#F43F5E", glowHex: "#FFF1F2" },
      { id: "sh-7b", code: "CL2", labelAr: "صفاء ناعم", labelEn: "Pure Clarity", swatchHex: "#67E8F9", glowHex: "#ECFEFF" },
    ],
  },
  {
    id: 8,
    sku: "ORV-SK-108",
    slug: "hydra-foam-balancing-wash",
    category: "cleansers",
    categoryAr: "غسولات لطيفة",
    categoryEn: "Gentle Cleansers",
    nameAr: "غسول رغوي متوازن بالبانثينول",
    nameEn: "Panthenol Balancing Foam Wash",
    descriptionAr:
      "رغوة ناعمة تزيل آثار اليوم وتترك البشرة نقية ومرتاحة بدون شد.",
    descriptionEn:
      "Soft foam wash that lifts daily buildup and leaves skin comfortable.",
    imageUrl: SKIN_CATEGORY_IMAGES.cleansers,
    volumeMl: 150,
    originalPriceEgp: 550,
    discountPct: 10,
    inStock: true,
    shades: [
      { id: "sh-8a", code: "FW1", labelAr: "لؤلؤي مائي", labelEn: "Water Pearl", swatchHex: "#38BDF8", glowHex: "#E0F2FE" },
      { id: "sh-8b", code: "FW2", labelAr: "ذهبي ناعم", labelEn: "Soft Gold", swatchHex: "#EAB308", glowHex: "#FEF9C3" },
    ],
  },
  {
    id: 9,
    sku: "ORV-SK-109",
    slug: "invisible-glow-sun-shield-spf50",
    category: "sunscreen",
    categoryAr: "حماية من الشمس",
    categoryEn: "Sun Protection",
    nameAr: "واقي شمس شفاف بإشراقة SPF50+",
    nameEn: "Invisible Glow Sun Shield SPF50+",
    descriptionAr:
      "حماية يومية خفيفة بقوام غير دهني ولمسة إشراقة ناعمة تناسب ما قبل المكياج.",
    descriptionEn:
      "Lightweight daily shield with a non-greasy finish and subtle glow base.",
    imageUrl: SKIN_CATEGORY_IMAGES.sunscreen,
    volumeMl: 50,
    originalPriceEgp: 820,
    discountPct: 20,
    inStock: true,
    shades: [
      { id: "sh-9a", code: "SP1", labelAr: "شفاف مضيء", labelEn: "Clear Glow", swatchHex: "#FDE047", glowHex: "#FEF9C3" },
      { id: "sh-9b", code: "SP2", labelAr: "نيود خفيف", labelEn: "Light Tint", swatchHex: "#E7C6A5", glowHex: "#FFF7ED" },
    ],
  },
  {
    id: 10,
    sku: "ORV-SK-110",
    slug: "golden-tinted-mineral-spf50",
    category: "sunscreen",
    categoryAr: "حماية من الشمس",
    categoryEn: "Sun Protection",
    nameAr: "واقي شمس بلون ذهبي متجانس",
    nameEn: "Golden Tinted Mineral Shield SPF50",
    descriptionAr:
      "يوحد مظهر البشرة بلون خفيف متجانس مع حماية يومية مريحة.",
    descriptionEn:
      "Evens complexion appearance with a sheer tint and comfortable daily wear.",
    imageUrl: SKIN_CATEGORY_IMAGES.sunscreen,
    volumeMl: 50,
    originalPriceEgp: 860,
    discountPct: 15,
    inStock: true,
    shades: [
      { id: "sh-10a", code: "TM1", labelAr: "عسلي فاتح", labelEn: "Light Honey", swatchHex: "#D97706", glowHex: "#FEF3C7" },
      { id: "sh-10b", code: "TM2", labelAr: "برونزي دافئ", labelEn: "Warm Bronze", swatchHex: "#92400E", glowHex: "#FDE68A" },
    ],
  },
  {
    id: 11,
    sku: "ORV-SK-111",
    slug: "peptide-firming-velvet-cream",
    category: "creams",
    categoryAr: "كريمات البشرة",
    categoryEn: "Face Creams",
    nameAr: "كريم الببتيد لشد ونعومة البشرة",
    nameEn: "Peptide Firming Velvet Cream",
    descriptionAr:
      "يدعم تماسك البشرة ويمنحها ملمساً مخملياً مشدوداً بتركيبة مغذية.",
    descriptionEn:
      "Supports skin firmness with a velvety, nourishing peptide complex.",
    imageUrl: SKIN_CATEGORY_IMAGES.creams,
    volumeMl: 50,
    originalPriceEgp: 1120,
    discountPct: 20,
    inStock: true,
    shades: [
      { id: "sh-11a", code: "P01", labelAr: "عاجي ملكي", labelEn: "Royal Ivory", swatchHex: "#F5F5F4", glowHex: "#FEF3C7" },
      { id: "sh-11b", code: "P02", labelAr: "ذهبي وردي", labelEn: "Rose Gold", swatchHex: "#E11D48", glowHex: "#FCE7F3" },
    ],
  },
  {
    id: 12,
    sku: "ORV-SK-112",
    slug: "niacinamide-pore-balance-cream",
    category: "creams",
    categoryAr: "كريمات البشرة",
    categoryEn: "Face Creams",
    nameAr: "كريم جل النياسيناميد للبشرة المختلطة",
    nameEn: "Niacinamide Pore-Balance Gel Cream",
    descriptionAr:
      "قوام جل-كريم خفيف يوازن اللمعان الزائد ويرطب دون انسداد المسام.",
    descriptionEn:
      "Featherlight gel-cream that balances shine and hydrates without clogging pores.",
    imageUrl: SKIN_CATEGORY_IMAGES.creams,
    volumeMl: 50,
    originalPriceEgp: 760,
    discountPct: 15,
    inStock: true,
    shades: [
      { id: "sh-12a", code: "N01", labelAr: "نعناعي نقي", labelEn: "Pure Mint", swatchHex: "#34D399", glowHex: "#ECFDF5" },
      { id: "sh-12b", code: "N02", labelAr: "أزرق ثلجي", labelEn: "Ice Blue", swatchHex: "#7DD3FC", glowHex: "#F0F9FF" },
    ],
  },
  {
    id: 13,
    sku: "ORV-SK-113",
    slug: "collagen-ruby-plump-cream",
    category: "creams",
    categoryAr: "كريمات البشرة",
    categoryEn: "Face Creams",
    nameAr: "كريم الكولاجين البحري والروبي",
    nameEn: "Marine Collagen & Ruby Cream",
    descriptionAr:
      "يعزز حيوية البشرة ونضارتها بلمسة وردية طبيعية مشرقة.",
    descriptionEn:
      "Boosts skin vitality and bounce with a subtle, healthy rosy radiance.",
    imageUrl: SKIN_CATEGORY_IMAGES.creams,
    volumeMl: 50,
    originalPriceEgp: 1080,
    discountPct: 25,
    inStock: true,
    shades: [
      { id: "sh-13a", code: "CR1", labelAr: "روبي ناعم", labelEn: "Soft Ruby", swatchHex: "#BE123C", glowHex: "#FFE4E6" },
      { id: "sh-13b", code: "CR2", labelAr: "لؤلؤ وردي", labelEn: "Pink Pearl", swatchHex: "#F9A8D4", glowHex: "#FDF2F8" },
    ],
  },
  {
    id: 14,
    sku: "ORV-SK-114",
    slug: "centella-cica-sos-balm",
    category: "creams",
    categoryAr: "كريمات البشرة",
    categoryEn: "Face Creams",
    nameAr: "بلسم السنتيلا المهدئ الفوري",
    nameEn: "Centella Cica SOS Recovery Balm",
    descriptionAr:
      "بلسم غني يهدئ المناطق الجافة والحساسة ويعيد الراحة للبشرة المجهدة.",
    descriptionEn:
      "Rich balm that soothes dry, sensitive areas and restores comfort.",
    imageUrl: SKIN_CATEGORY_IMAGES.creams,
    volumeMl: 40,
    originalPriceEgp: 720,
    discountPct: 10,
    inStock: true,
    shades: [
      { id: "sh-14a", code: "SC1", labelAr: "أخضر عشبي", labelEn: "Herbal Green", swatchHex: "#059669", glowHex: "#D1FAE5" },
      { id: "sh-14b", code: "SC2", labelAr: "كريمي ناعم", labelEn: "Soft Cream", swatchHex: "#FEF3C7", glowHex: "#FFFBEB" },
    ],
  },
  {
    id: 15,
    sku: "ORV-SK-115",
    slug: "eye-contour-gold-caffeine-cream",
    category: "creams",
    categoryAr: "كريمات البشرة",
    categoryEn: "Face Creams",
    nameAr: "كريم محيط العين بالكافيين والذهب",
    nameEn: "Gold & Caffeine Eye Contour Cream",
    descriptionAr:
      "يرطب منطقة حول العين بلطف ويمنحها مظهراً منتعشاً ومضيئاً.",
    descriptionEn:
      "Gently hydrates the under-eye area for a refreshed, luminous look.",
    imageUrl: SKIN_CATEGORY_IMAGES.creams,
    volumeMl: 20,
    originalPriceEgp: 680,
    discountPct: 15,
    inStock: true,
    shades: [
      { id: "sh-15a", code: "EY1", labelAr: "شامبين مضيء", labelEn: "Illuminating Champagne", swatchHex: "#FBBF24", glowHex: "#FEF9C3" },
      { id: "sh-15b", code: "EY2", labelAr: "خوخي فاتح", labelEn: "Light Peach", swatchHex: "#FDBA74", glowHex: "#FFEDD5" },
    ],
  },
  {
    id: 16,
    sku: "ORV-SK-116",
    slug: "alpha-arbutin-spot-correct-serum",
    category: "serums",
    categoryAr: "سيرومات مركزة",
    categoryEn: "Targeted Serums",
    nameAr: "سيروم ألفا أربوتين لتوحيد اللون",
    nameEn: "Alpha Arbutin Tone-Correcting Serum",
    descriptionAr:
      "يعمل على تحسين تجانس البشرة وتقليل آثار البقع الداكنة بلطف.",
    descriptionEn:
      "Helps improve skin uniformity and visibly softens dark spots.",
    imageUrl: SKIN_CATEGORY_IMAGES.serums,
    volumeMl: 30,
    originalPriceEgp: 830,
    discountPct: 20,
    inStock: true,
    shades: [
      { id: "sh-16a", code: "AA1", labelAr: "كريستال نقي", labelEn: "Pure Crystal", swatchHex: "#E0F2FE", glowHex: "#FFFFFF" },
      { id: "sh-16b", code: "AA2", labelAr: "ذهبي خفيف", labelEn: "Sheer Gold", swatchHex: "#FDE047", glowHex: "#FEFCE8" },
    ],
  },
  {
    id: 17,
    sku: "ORV-SK-117",
    slug: "retinol-silk-night-elixir",
    category: "serums",
    categoryAr: "سيرومات مركزة",
    categoryEn: "Targeted Serums",
    nameAr: "إكسير الريتينول الليلي الناعم",
    nameEn: "Gentle Silk Retinol Night Elixir",
    descriptionAr:
      "تركيبة ليلية متوازنة لتجديد ملمس البشرة وزيادة نعومتها وإشراقتها.",
    descriptionEn:
      "Balanced night elixir that refines skin texture and boosts smoothness.",
    imageUrl: SKIN_CATEGORY_IMAGES.serums,
    volumeMl: 30,
    originalPriceEgp: 990,
    discountPct: 20,
    inStock: true,
    shades: [
      { id: "sh-17a", code: "RT1", labelAr: "كهرمان ليلي", labelEn: "Night Amber", swatchHex: "#B45309", glowHex: "#FEF3C7" },
      { id: "sh-17b", code: "RT2", labelAr: "بنفسجي هادئ", labelEn: "Calm Violet", swatchHex: "#7E22CE", glowHex: "#F3E8FF" },
    ],
  },
  {
    id: 18,
    sku: "ORV-SK-118",
    slug: "salicylic-clear-pore-serum",
    category: "serums",
    categoryAr: "سيرومات مركزة",
    categoryEn: "Targeted Serums",
    nameAr: "سيروم الساليسيليك لتنقية المسام",
    nameEn: "Salicylic 2% Clear Pore Serum",
    descriptionAr:
      "ينظف المسام بلطف ويقلل الرؤوس السوداء واللمعان الزائد للبشرة الدهنية.",
    descriptionEn:
      "Gently decongests pores and reduces excess shine for oily skin.",
    imageUrl: SKIN_CATEGORY_IMAGES.serums,
    volumeMl: 30,
    originalPriceEgp: 710,
    discountPct: 15,
    inStock: true,
    shades: [
      { id: "sh-18a", code: "SL1", labelAr: "زمرد شفاف", labelEn: "Clear Emerald", swatchHex: "#10B981", glowHex: "#D1FAE5" },
      { id: "sh-18b", code: "SL2", labelAr: "سماوي بارد", labelEn: "Cool Sky", swatchHex: "#0EA5E9", glowHex: "#E0F2FE" },
    ],
  },
  {
    id: 19,
    sku: "ORV-SK-119",
    slug: "propolis-honey-glow-ampoule",
    category: "serums",
    categoryAr: "سيرومات مركزة",
    categoryEn: "Targeted Serums",
    nameAr: "أمبول العسل والبروبوليس المغذي",
    nameEn: "Propolis & Honey Glow Ampoule",
    descriptionAr:
      "يغذي البشرة المجهدة ويمنحها توهجاً صحياً وملمساً ناعماً كالحرير.",
    descriptionEn:
      "Nourishes tired skin for a healthy honeyed glow and silky feel.",
    imageUrl: SKIN_CATEGORY_IMAGES.serums,
    volumeMl: 35,
    originalPriceEgp: 870,
    discountPct: 20,
    inStock: true,
    shades: [
      { id: "sh-19a", code: "PR1", labelAr: "عسل ذهبي", labelEn: "Golden Honey", swatchHex: "#D97706", glowHex: "#FEF3C7" },
      { id: "sh-19b", code: "PR2", labelAr: "شمع النحل", labelEn: "Beeswax Cream", swatchHex: "#FDE68A", glowHex: "#FFFBEB" },
    ],
  },
  {
    id: 20,
    sku: "ORV-SK-120",
    slug: "snail-mucin-peptide-essence",
    category: "serums",
    categoryAr: "سيرومات مركزة",
    categoryEn: "Targeted Serums",
    nameAr: "إيسنس الإصلاح والمرونة المكثف",
    nameEn: "Dual Peptide Repair Essence",
    descriptionAr:
      "يدعم تجدد البشرة ويمنحها ترطيباً مرناً ولمعاناً زجاجياً صحياً.",
    descriptionEn:
      "Supports skin renewal and delivers bouncy, glass-skin hydration.",
    imageUrl: SKIN_CATEGORY_IMAGES.serums,
    volumeMl: 100,
    originalPriceEgp: 920,
    discountPct: 15,
    inStock: true,
    shades: [
      { id: "sh-20a", code: "DP1", labelAr: "زجاجي شفاف", labelEn: "Glass Clear", swatchHex: "#CBD5E1", glowHex: "#FFFFFF" },
      { id: "sh-20b", code: "DP2", labelAr: "لؤلؤي وردي", labelEn: "Rose Luster", swatchHex: "#FDA4AF", glowHex: "#FFF1F2" },
    ],
  },
  {
    id: 21,
    sku: "ORV-SK-121",
    slug: "24k-gold-peel-off-radiance-mask",
    category: "masks",
    categoryAr: "ماسكات وعناية ليلية",
    categoryEn: "Masks & Night Care",
    nameAr: "ماسك الذهب الملكي المجدد للإشراقة",
    nameEn: "24K Royal Gold Radiance Mask",
    descriptionAr:
      "يزيل الشوائب السطحية بلطف ويترك البشرة ناعمة ومشرقة قبل المناسبات.",
    descriptionEn:
      "Lifts surface dullness to leave skin luminous and event-ready.",
    imageUrl: SKIN_CATEGORY_IMAGES.masks,
    volumeMl: 75,
    originalPriceEgp: 780,
    discountPct: 20,
    inStock: true,
    shades: [
      { id: "sh-21a", code: "GM1", labelAr: "ذهب 24 قيراط", labelEn: "24K Gold", swatchHex: "#CDA434", glowHex: "#FEF08A" },
      { id: "sh-21b", code: "GM2", labelAr: "برونز لامع", labelEn: "Shimmer Bronze", swatchHex: "#B45309", glowHex: "#FDE68A" },
    ],
  },
  {
    id: 22,
    sku: "ORV-SK-122",
    slug: "matcha-green-tea-soothing-mask",
    category: "masks",
    categoryAr: "ماسكات وعناية ليلية",
    categoryEn: "Masks & Night Care",
    nameAr: "ماسك الماتشا والشاي الأخضر المهدئ",
    nameEn: "Matcha Green Tea Calming Mask",
    descriptionAr:
      "غني بمضادات الأكسدة لتهدئة البشرة وإنعاشها بلمسة باردة مريحة.",
    descriptionEn:
      "Antioxidant-rich mask that cools, refreshes, and calms stressed skin.",
    imageUrl: SKIN_CATEGORY_IMAGES.masks,
    volumeMl: 75,
    originalPriceEgp: 650,
    discountPct: 15,
    inStock: true,
    shades: [
      { id: "sh-22a", code: "MT1", labelAr: "ماتشا زمردي", labelEn: "Emerald Matcha", swatchHex: "#15803D", glowHex: "#DCFCE7" },
      { id: "sh-22b", code: "MT2", labelAr: "نعناع ناعم", labelEn: "Soft Mint", swatchHex: "#6EE7B7", glowHex: "#ECFDF5" },
    ],
  },
  {
    id: 23,
    sku: "ORV-SK-123",
    slug: "hydra-jelly-watermelon-mask",
    category: "masks",
    categoryAr: "ماسكات وعناية ليلية",
    categoryEn: "Masks & Night Care",
    nameAr: "ماسك الجيلي المائي للانتعاش الفوري",
    nameEn: "Aqua Berry Hydrating Jelly Mask",
    descriptionAr:
      "يروي عطش البشرة الجافة في 15 دقيقة بتركيبة جيلي خفيفة ومنعشة.",
    descriptionEn:
      "Quenches thirsty skin in 15 minutes with a cooling jelly texture.",
    imageUrl: SKIN_CATEGORY_IMAGES.masks,
    volumeMl: 80,
    originalPriceEgp: 620,
    discountPct: 10,
    inStock: true,
    shades: [
      { id: "sh-23a", code: "JB1", labelAr: "توت وردي", labelEn: "Berry Pink", swatchHex: "#FB7185", glowHex: "#FFE4E6" },
      { id: "sh-23b", code: "JB2", labelAr: "أكوا شفاف", labelEn: "Clear Aqua", swatchHex: "#38BDF8", glowHex: "#E0F2FE" },
    ],
  },
  {
    id: 24,
    sku: "ORV-SK-124",
    slug: "lip-sleeping-berry-gold-mask",
    category: "masks",
    categoryAr: "ماسكات وعناية ليلية",
    categoryEn: "Masks & Night Care",
    nameAr: "ماسك الشفاه الليلي بالتوت والذهب",
    nameEn: "Berry & Gold Overnight Lip Mask",
    descriptionAr:
      "يرطب الشفاه بعمق أثناء الليل ويمنحها نعومة ولمعة وردية طبيعية.",
    descriptionEn:
      "Deeply conditions lips overnight for soft, plush morning comfort.",
    imageUrl: SKIN_CATEGORY_IMAGES.masks,
    volumeMl: 20,
    originalPriceEgp: 440,
    discountPct: 15,
    inStock: true,
    shades: [
      { id: "sh-24a", code: "LP1", labelAr: "توت مخملي", labelEn: "Velvet Berry", swatchHex: "#E11D48", glowHex: "#FFE4E6" },
      { id: "sh-24b", code: "LP2", labelAr: "عسل شفاف", labelEn: "Clear Honey", swatchHex: "#FBBF24", glowHex: "#FEF9C3" },
    ],
  },
  {
    id: 25,
    sku: "ORV-SK-125",
    slug: "micellar-rose-water-cleanser",
    category: "cleansers",
    categoryAr: "غسولات لطيفة",
    categoryEn: "Gentle Cleansers",
    nameAr: "ماء ميسيلار بالورد لإزالة المكياج",
    nameEn: "Damask Rose Micellar Cleansing Water",
    descriptionAr:
      "يزيل المكياج والشوائب بمسحة واحدة لطيفة دون الحاجة للفرك.",
    descriptionEn:
      "Dissolves makeup and impurities in one gentle swipe without rubbing.",
    imageUrl: SKIN_CATEGORY_IMAGES.cleansers,
    volumeMl: 200,
    originalPriceEgp: 490,
    discountPct: 10,
    inStock: true,
    shades: [
      { id: "sh-25a", code: "MC1", labelAr: "ماء الورد", labelEn: "Rose Water", swatchHex: "#FDA4AF", glowHex: "#FFF1F2" },
      { id: "sh-25b", code: "MC2", labelAr: "نقاء كريستال", labelEn: "Crystal Pure", swatchHex: "#E2E8F0", glowHex: "#FFFFFF" },
    ],
  },
  {
    id: 26,
    sku: "ORV-SK-126",
    slug: "silk-cleansing-oil-balm",
    category: "cleansers",
    categoryAr: "غسولات لطيفة",
    categoryEn: "Gentle Cleansers",
    nameAr: "زيت التنظيف الحريري لإذابة المكياج",
    nameEn: "Silky Botanical Cleansing Oil",
    descriptionAr:
      "يتحول إلى حليب ناعم عند ملامسة الماء ليزيل المكياج المقاوم للماء بسهولة.",
    descriptionEn:
      "Emulsifies into a soft milk with water to melt waterproof makeup effortlessly.",
    imageUrl: SKIN_CATEGORY_IMAGES.cleansers,
    volumeMl: 150,
    originalPriceEgp: 670,
    discountPct: 20,
    inStock: true,
    shades: [
      { id: "sh-26a", code: "CO1", labelAr: "ذهب نباتي", labelEn: "Botanical Gold", swatchHex: "#EAB308", glowHex: "#FEF9C3" },
      { id: "sh-26b", code: "CO2", labelAr: "شامبين ناعم", labelEn: "Soft Champagne", swatchHex: "#FDE68A", glowHex: "#FFFBEB" },
    ],
  },
  {
    id: 27,
    sku: "ORV-SK-127",
    slug: "oat-milk-sensitive-cleanser",
    category: "cleansers",
    categoryAr: "غسولات لطيفة",
    categoryEn: "Gentle Cleansers",
    nameAr: "غسول حليب الشوفان للبشرة الحساسة",
    nameEn: "Oat Milk Ultra-Calm Cream Cleanser",
    descriptionAr:
      "غسول كريمي خالٍ من العطور ينظف البشرة الحساسة بأقصى درجات اللطف.",
    descriptionEn:
      "Fragrance-free creamy wash tailored for ultra-sensitive skin.",
    imageUrl: SKIN_CATEGORY_IMAGES.cleansers,
    volumeMl: 150,
    originalPriceEgp: 590,
    discountPct: 15,
    inStock: true,
    shades: [
      { id: "sh-27a", code: "OM1", labelAr: "حليب الشوفان", labelEn: "Oat Milk", swatchHex: "#F5F5F4", glowHex: "#FFFFFF" },
      { id: "sh-27b", code: "OM2", labelAr: "عاجي ناعم", labelEn: "Soft Ivory", swatchHex: "#FEF3C7", glowHex: "#FFFBEB" },
    ],
  },
  {
    id: 28,
    sku: "ORV-SK-128",
    slug: "matte-velvet-sun-gel-spf50",
    category: "sunscreen",
    categoryAr: "حماية من الشمس",
    categoryEn: "Sun Protection",
    nameAr: "جل واقي شمس مطفي للبشرة الدهنية SPF50",
    nameEn: "Matte Velvet Oil-Control Sun Gel SPF50",
    descriptionAr:
      "يمتص اللمعان الزائد ويترك ملمساً مخملياً ناعماً طوال النهار.",
    descriptionEn:
      "Controls excess shine and leaves a smooth, velvety matte finish.",
    imageUrl: SKIN_CATEGORY_IMAGES.sunscreen,
    volumeMl: 50,
    originalPriceEgp: 790,
    discountPct: 15,
    inStock: true,
    shades: [
      { id: "sh-28a", code: "MS1", labelAr: "شفاف مطفي", labelEn: "Clear Matte", swatchHex: "#CBD5E1", glowHex: "#F8FAFC" },
      { id: "sh-28b", code: "MS2", labelAr: "نعناع خفيف", labelEn: "Light Mint", swatchHex: "#6EE7B7", glowHex: "#ECFDF5" },
    ],
  },
  {
    id: 29,
    sku: "ORV-SK-129",
    slug: "sun-mist-hydrating-spray-spf50",
    category: "sunscreen",
    categoryAr: "حماية من الشمس",
    categoryEn: "Sun Protection",
    nameAr: "رذاذ واقي شمس منعش فوق المكياج SPF50",
    nameEn: "Dewy Refresh Sun Mist Spray SPF50",
    descriptionAr:
      "بخاخ خفيف لتجديد الحماية من الشمس بسهولة فوق المكياج دون إفساده.",
    descriptionEn:
      "Ultra-fine mist for effortless SPF reapplication over makeup.",
    imageUrl: SKIN_CATEGORY_IMAGES.sunscreen,
    volumeMl: 100,
    originalPriceEgp: 750,
    discountPct: 20,
    inStock: true,
    shades: [
      { id: "sh-29a", code: "SM1", labelAr: "ندى شفاف", labelEn: "Clear Dew", swatchHex: "#7DD3FC", glowHex: "#F0F9FF" },
      { id: "sh-29b", code: "SM2", labelAr: "بريق ذهبي", labelEn: "Gold Mist", swatchHex: "#FDE047", glowHex: "#FEFCE8" },
    ],
  },
  {
    id: 30,
    sku: "ORV-SK-130",
    slug: "after-sun-aloe-emerald-gel",
    category: "sunscreen",
    categoryAr: "حماية من الشمس",
    categoryEn: "Sun Protection",
    nameAr: "جل الألوفيرا والزمرد المبرد بعد الشمس",
    nameEn: "Emerald Aloe Cooling After-Sun Gel",
    descriptionAr:
      "يبرد البشرة ويرطبها فوراً بعد التعرض للشمس بتركيبة منعشة وسريعة الامتصاص.",
    descriptionEn:
      "Instantly cools, hydrates, and comforts sun-exposed skin.",
    imageUrl: SKIN_CATEGORY_IMAGES.sunscreen,
    volumeMl: 120,
    originalPriceEgp: 560,
    discountPct: 15,
    inStock: true,
    shades: [
      { id: "sh-30a", code: "AS1", labelAr: "زمرد بارد", labelEn: "Cool Emerald", swatchHex: "#10B981", glowHex: "#D1FAE5" },
      { id: "sh-30b", code: "AS2", labelAr: "أكوا منعش", labelEn: "Fresh Aqua", swatchHex: "#22D3EE", glowHex: "#ECFEFF" },
    ],
  },
];

function computeFinalPrice(
  originalEgp: number,
  discountPct: number,
  extraEgp = 0
): number {
  const discounted = Math.round(originalEgp * (1 - discountPct / 100));
  return Math.max(20, discounted + extraEgp);
}

export default function SkinPage() {
  const [isArabic, setIsArabic] = useState(true);
  const [isDark, setIsDark] = useState(true);
  const [category, setCategory] = useState<SkinCategorySlug>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyDiscounted, setOnlyDiscounted] = useState(false);

  const [selectedShadeMap, setSelectedShadeMap] = useState<
    Record<string, string>
  >(() => {
    const map: Record<string, string> = {};
    ORVELIA_SKIN_MODELS_30.forEach((m) => {
      map[String(m.id)] = m.shades[0]?.id ?? "";
    });
    return map;
  });

  const [cart, setCart] = useState<SkinCartLine[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(false);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  const [orderSuccess, setOrderSuccess] = useState<{
    orderCode: string;
    totalEgp: number;
    savedEgp: number;
    customerName: string;
  } | null>(null);

  useEffect(() => {
    const syncTheme = () => {
      const saved = localStorage.getItem("orvelia-theme");
      if (saved === "dark" || saved === "light") {
        setIsDark(saved === "dark");
      } else {
        setIsDark(document.documentElement.classList.contains("dark"));
      }
    };
    syncTheme();
    const obs = new MutationObserver(syncTheme);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => obs.disconnect();
  }, []);

  const toggleDarkMode = () => {
    setIsDark((prev) => {
      const next = !prev;
      localStorage.setItem("orvelia-theme", next ? "dark" : "light");
      document.documentElement.classList.toggle("dark", next);
      return next;
    });
  };

  const filteredModels = useMemo(() => {
    return ORVELIA_SKIN_MODELS_30.filter((m) => {
      const matchesCat = category === "all" || m.category === category;
      const matchesDisc = !onlyDiscounted || m.discountPct > 0;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        m.nameAr.toLowerCase().includes(q) ||
        m.nameEn.toLowerCase().includes(q) ||
        m.sku.toLowerCase().includes(q) ||
        m.descriptionAr.toLowerCase().includes(q) ||
        m.descriptionEn.toLowerCase().includes(q);
      return matchesCat && matchesDisc && matchesSearch;
    });
  }, [category, onlyDiscounted, searchQuery]);

  const getActiveShade = (model: SkinCareModelItem): SkinShadeVariant => {
    const chosenId = selectedShadeMap[String(model.id)];
    return model.shades.find((s) => s.id === chosenId) ?? model.shades[0];
  };

  const handleAddModel = (model: SkinCareModelItem) => {
    const shade = getActiveShade(model);
    const unitPriceEgp = computeFinalPrice(
      model.originalPriceEgp,
      model.discountPct,
      shade?.extraPriceEgp ?? 0
    );
    const lineKey = `${model.id}__${shade?.id ?? "default"}`;

    setCart((prev) => {
      const found = prev.find((l) => l.lineKey === lineKey);
      if (found) {
        return prev.map((l) =>
          l.lineKey === lineKey ? { ...l, qty: l.qty + 1 } : l
        );
      }
      return [...prev, { lineKey, model, shade, unitPriceEgp, qty: 1 }];
    });

    setOrderSuccess(null);
    setCheckoutStep(false);
    setDrawerOpen(true);
  };

  const updateLineQty = (lineKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((l) => (l.lineKey === lineKey ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0)
    );
  };

  const totalItems = useMemo(
    () => cart.reduce((sum, l) => sum + l.qty, 0),
    [cart]
  );

  const totalAfterDiscountEgp = useMemo(
    () => cart.reduce((sum, l) => sum + l.unitPriceEgp * l.qty, 0),
    [cart]
  );

  const totalSavedEgp = useMemo(
    () =>
      cart.reduce((sum, l) => {
        const before = l.model.originalPriceEgp * l.qty;
        const after = l.unitPriceEgp * l.qty;
        return sum + Math.max(0, before - after);
      }, 0),
    [cart]
  );

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const orderCode = `ORV-SKN-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderSuccess({
      orderCode,
      totalEgp: totalAfterDiscountEgp,
      savedEgp: totalSavedEgp,
      customerName: fullName.trim(),
    });
    setCart([]);
    setCheckoutStep(false);
    setDrawerOpen(false);
  };

  const shellClass = isDark
    ? "bg-[#020202] text-white"
    : "bg-slate-50 text-slate-900";
  const cardClass = isDark
    ? "bg-[#000b18]/95 border-white/10 text-white"
    : "bg-white border-slate-200 text-slate-900 shadow-sm";
  const mutedClass = isDark ? "text-slate-400" : "text-slate-600";

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className={`min-h-screen transition-colors duration-300 ${shellClass}`}
    >
      <header className="border-b border-white/10 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CDA434]/45 bg-[#CDA434]/10 px-3.5 py-1 text-xs font-black text-[#CDA434]">
              <Layers className="h-3.5 w-3.5" />
              {isArabic
                ? `كتالوج مركز البشرة (${ORVELIA_SKIN_MODELS_30.length} موديلات)`
                : `ORVELIA SKIN CATALOG (${ORVELIA_SKIN_MODELS_30.length} MODELS)`}
            </span>
            <h1 className="mt-2.5 text-2xl font-black sm:text-4xl">
              {isArabic
                ? "موديلات العناية بالبشرة — اختيار الدرجة واللون والطلب المباشر"
                : "Skin Care Models — Shades, Colors, Discounts & Direct Order"}
            </h1>
            <p className={`mt-1.5 text-xs sm:text-sm ${mutedClass}`}>
              {isArabic
                ? "كل موديل مرفق بصورته وخيارات الدرجات والألوان والسعر بعد الخصم، مع إمكانية إضافة بياناتك وإتمام الطلب."
                : "Each model displays its image, shade & color variants, discounted price, and full customer order checkout."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsArabic((prev) => !prev)}
              className="rounded-2xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-extrabold transition hover:bg-white/10"
            >
              {isArabic ? "English" : "العربية"}
            </button>

            <button
              type="button"
              onClick={toggleDarkMode}
              className="inline-flex items-center gap-1.5 rounded-2xl border border-[#CDA434]/45 bg-white/5 px-4 py-2.5 text-xs font-extrabold transition hover:bg-white/10"
            >
              {isDark ? (
                <>
                  <Sun className="h-4 w-4 text-[#CDA434]" />
                  <span>{isArabic ? "وضع نهاري" : "Light Mode"}</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-indigo-500" />
                  <span>{isArabic ? "دارك مود" : "Dark Mode"}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#CDA434] to-emerald-400 px-5 py-3 text-xs font-black text-slate-950 shadow-lg transition hover:opacity-95 sm:text-sm"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{isArabic ? "سلة الطلب" : "Order Bag"}</span>
              <span className="rounded-full bg-slate-950 px-2 py-0.5 text-[11px] font-black text-amber-300">
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {orderSuccess && (
          <div className="mb-8 rounded-3xl border border-emerald-400/50 bg-emerald-500/15 p-5 text-emerald-100">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-400" />
                <div>
                  <p className="text-sm font-black sm:text-base">
                    {isArabic
                      ? `تم تأكيد الطلب بنجاح! كود الطلب: ${orderSuccess.orderCode}`
                      : `Order Confirmed! Order Code: ${orderSuccess.orderCode}`}
                  </p>
                  <p className="text-xs text-emerald-200/90">
                    {isArabic
                      ? `العميلة: ${orderSuccess.customerName} • الإجمالي: ${orderSuccess.totalEgp.toLocaleString()} ج.م • التوفير: ${orderSuccess.savedEgp.toLocaleString()} ج.م`
                      : `Customer: ${orderSuccess.customerName} • Total: ${orderSuccess.totalEgp.toLocaleString()} EGP • Saved: ${orderSuccess.savedEgp.toLocaleString()} EGP`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOrderSuccess(null)}
                className="rounded-xl border border-emerald-400/40 px-3 py-1.5 text-xs font-extrabold"
              >
                {isArabic ? "إغلاق" : "Close"}
              </button>
            </div>
          </div>
        )}

        <div className={`rounded-3xl border p-5 ${cardClass}`}>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-2">
              {[
                { key: "all" as const, ar: "الكل", en: "All" },
                { key: "creams" as const, ar: "كريمات", en: "Creams" },
                { key: "serums" as const, ar: "سيرومات", en: "Serums" },
                { key: "masks" as const, ar: "ماسكات", en: "Masks" },
                { key: "cleansers" as const, ar: "غسولات", en: "Cleansers" },
                { key: "sunscreen" as const, ar: "واقي شمس", en: "Sunscreen" },
              ].map((tab) => {
                const active = category === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setCategory(tab.key)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-extrabold transition ${
                      active
                        ? "border-[#CDA434] bg-[#CDA434] text-black"
                        : "border-white/10 bg-white/[0.03] hover:border-white/25"
                    }`}
                  >
                    {isArabic ? tab.ar : tab.en}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="flex cursor-pointer items-center gap-2 text-xs font-extrabold">
                <input
                  type="checkbox"
                  checked={onlyDiscounted}
                  onChange={(e) => setOnlyDiscounted(e.target.checked)}
                  className="h-4 w-4 accent-emerald-400"
                />
                <span>
                  {isArabic ? "العروض والخصومات فقط" : "Discounted Only"}
                </span>
              </label>

              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 start-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isArabic ? "ابحثي عن موديل أو كود..." : "Search model or SKU..."
                  }
                  className={`rounded-xl border py-2 ps-8 pe-3 text-xs font-bold focus:border-[#CDA434] focus:outline-none ${
                    isDark
                      ? "border-white/15 bg-black/50 text-white"
                      : "border-slate-300 bg-slate-50 text-slate-900"
                  }`}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 xl:grid-cols-2">
          {filteredModels.map((model) => {
            const activeShade = getActiveShade(model);
            const finalPrice = computeFinalPrice(
              model.originalPriceEgp,
              model.discountPct,
              activeShade?.extraPriceEgp ?? 0
            );

            return (
              <motion.article
                key={String(model.id)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex flex-col justify-between overflow-hidden rounded-3xl border p-5 transition sm:flex-row sm:gap-5 ${cardClass}`}
              >
                <div className="relative h-56 w-full shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-black/40 sm:h-auto sm:w-44">
                  <img
                    src={model.imageUrl}
                    alt={isArabic ? model.nameAr : model.nameEn}
                    className="h-full w-full object-cover"
                  />

                  {model.discountPct > 0 && (
                    <span className="absolute top-2.5 start-2.5 inline-flex items-center gap-1 rounded-full bg-rose-600 px-2.5 py-1 text-[11px] font-black text-white shadow">
                      <Tag className="h-3 w-3" />-{model.discountPct}%
                    </span>
                  )}

                  {activeShade && (
                    <div
                      style={{
                        background: `radial-gradient(circle, ${activeShade.glowHex} 18%, ${activeShade.swatchHex} 88%)`,
                      }}
                      title={
                        isArabic ? activeShade.labelAr : activeShade.labelEn
                      }
                      className="absolute bottom-2.5 end-2.5 h-8 w-8 rounded-full border-2 border-white shadow-lg"
                    />
                  )}
                </div>

                <div className="mt-4 flex flex-1 flex-col justify-between sm:mt-0">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-bold text-cyan-400">
                        {isArabic ? model.categoryAr : model.categoryEn} ·{" "}
                        {model.volumeMl}ml
                      </span>
                      <span className="font-mono text-[#CDA434]">
                        {model.sku}
                      </span>
                    </div>

                    <h2 className="mt-1.5 text-base font-black sm:text-lg">
                      {isArabic ? model.nameAr : model.nameEn}
                    </h2>

                    <p className={`mt-1 text-xs leading-relaxed ${mutedClass}`}>
                      {isArabic ? model.descriptionAr : model.descriptionEn}
                    </p>

                    {model.shades.length > 0 && (
                      <div className="mt-3.5">
                        <div className="flex items-center justify-between text-[11px] font-extrabold">
                          <span className="inline-flex items-center gap-1 text-[#CDA434]">
                            <Palette className="h-3.5 w-3.5" />
                            {isArabic ? "الدرجة واللون:" : "Shade & Color:"}
                          </span>
                          <span className="text-emerald-400">
                            {isArabic
                              ? activeShade.labelAr
                              : activeShade.labelEn}
                          </span>
                        </div>

                        <div className="mt-2 flex flex-wrap gap-2">
                          {model.shades.map((sh) => {
                            const selected = sh.id === activeShade?.id;
                            return (
                              <button
                                key={sh.id}
                                type="button"
                                onClick={() =>
                                  setSelectedShadeMap((prev) => ({
                                    ...prev,
                                    [String(model.id)]: sh.id,
                                  }))
                                }
                                className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-[11px] font-extrabold transition ${
                                  selected
                                    ? "border-[#CDA434] bg-[#CDA434]/20 text-white"
                                    : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25"
                                }`}
                              >
                                <span
                                  className="h-3.5 w-3.5 rounded-full border border-white/40"
                                  style={{ backgroundColor: sh.swatchHex }}
                                />
                                <span>
                                  {isArabic ? sh.labelAr : sh.labelEn}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5">
                    <div>
                      {model.discountPct > 0 && (
                        <span className="text-xs font-bold text-slate-400 line-through">
                          {model.originalPriceEgp}{" "}
                          {isArabic ? "ج.م" : "EGP"}
                        </span>
                      )}
                      <div className="text-lg font-black text-emerald-400">
                        {finalPrice} {isArabic ? "ج.م" : "EGP"}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddModel(model)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#CDA434] to-emerald-400 px-4 py-2.5 text-xs font-black text-slate-950 transition hover:opacity-95"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>
                        {isArabic ? "اطلبي هذا الموديل" : "Order Model"}
                      </span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </main>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.div
              initial={{ x: isArabic ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: isArabic ? "-100%" : "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              dir={isArabic ? "rtl" : "ltr"}
              className={`flex h-full w-full max-w-md flex-col justify-between border-s p-6 shadow-2xl ${
                isDark
                  ? "border-[#CDA434]/35 bg-[#020202] text-white"
                  : "border-slate-200 bg-white text-slate-900"
              }`}
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-[#CDA434]" />
                  <h3 className="text-lg font-black">
                    {isArabic
                      ? `سلة الطلبات (${totalItems})`
                      : `Order Bag (${totalItems})`}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-xl border border-white/15 p-2 hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="my-4 flex-1 space-y-3 overflow-y-auto">
                {cart.length === 0 ? (
                  <p className="py-16 text-center text-xs font-bold text-slate-400">
                    {isArabic
                      ? "السلة فارغة — اختاري موديل والدرجة واللون واضغطي «اطلبي هذا الموديل»."
                      : "Your bag is empty—choose a model, shade, and color, then click Order Model."}
                  </p>
                ) : !checkoutStep ? (
                  cart.map((line) => (
                    <div
                      key={line.lineKey}
                      className={`flex items-center justify-between gap-3 rounded-2xl border p-3.5 ${cardClass}`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          style={{
                            backgroundColor: line.shade?.swatchHex ?? "#CDA434",
                          }}
                          className="h-9 w-9 shrink-0 rounded-full border-2 border-white/30"
                        />
                        <div>
                          <div className="text-xs font-black">
                            {isArabic ? line.model.nameAr : line.model.nameEn}
                          </div>
                          <div className="text-[11px] text-[#CDA434]">
                            {isArabic
                              ? `الدرجة: ${line.shade?.labelAr ?? ""}`
                              : `Shade: ${line.shade?.labelEn ?? ""}`}
                          </div>
                          <div className="text-xs font-extrabold text-emerald-400">
                            {(line.unitPriceEgp * line.qty).toLocaleString()}{" "}
                            {isArabic ? "ج.م" : "EGP"}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateLineQty(line.lineKey, -1)}
                          className="rounded-lg border border-white/15 p-1.5"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-black">
                          {line.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateLineQty(line.lineKey, 1)}
                          className="rounded-lg border border-white/15 p-1.5"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => updateLineQty(line.lineKey, -line.qty)}
                          className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-1.5 text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <form
                    id="skin-vault-order-form"
                    onSubmit={handleConfirmOrder}
                    className="space-y-3"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#CDA434]">
                      <UserCheck className="h-4 w-4" />
                      <span>
                        {isArabic
                          ? "بياناتك لإتمام الطلب:"
                          : "Your Details to Place Order:"}
                      </span>
                    </div>

                    <div>
                      <label className="block text-xs font-bold">
                        {isArabic ? "الاسم بالكامل *" : "Full Name *"}
                      </label>
                      <input
                        required
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={isArabic ? "الاسم الثلاثي" : "Full name"}
                        className="mt-1 w-full rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-xs text-white focus:border-[#CDA434] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold">
                        {isArabic ? "رقم الموبايل *" : "Phone Number *"}
                      </label>
                      <input
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="01xxxxxxxxx"
                        className="mt-1 w-full rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-xs text-white focus:border-[#CDA434] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold">
                        {isArabic ? "العنوان بالتفصيل *" : "Shipping Address *"}
                      </label>
                      <textarea
                        required
                        rows={2}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder={
                          isArabic
                            ? "المحافظة، المدينة، الشارع، رقم العقار"
                            : "City, street, building details"
                        }
                        className="mt-1 w-full rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-xs text-white focus:border-[#CDA434] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold">
                        {isArabic ? "ملاحظات (اختياري)" : "Notes (Optional)"}
                      </label>
                      <input
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-xs text-white focus:border-[#CDA434] focus:outline-none"
                      />
                    </div>
                  </form>
                )}
              </div>

              {cart.length > 0 && (
                <div className="space-y-2.5 border-t border-white/10 pt-4">
                  <div className="flex justify-between text-xs">
                    <span className="text-emerald-300">
                      {isArabic ? "إجمالي الخصم:" : "Total Discount:"}
                    </span>
                    <span className="font-extrabold text-emerald-400">
                      -{totalSavedEgp.toLocaleString()}{" "}
                      {isArabic ? "ج.م" : "EGP"}
                    </span>
                  </div>

                  <div className="flex justify-between text-base font-black">
                    <span>
                      {isArabic ? "الإجمالي بعد الخصم:" : "Final Total:"}
                    </span>
                    <span className="text-emerald-400">
                      {totalAfterDiscountEgp.toLocaleString()}{" "}
                      {isArabic ? "ج.م" : "EGP"}
                    </span>
                  </div>

                  {!checkoutStep ? (
                    <button
                      type="button"
                      onClick={() => setCheckoutStep(true)}
                      className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#CDA434] to-emerald-400 py-3 text-xs font-black text-slate-950 transition hover:opacity-95 sm:text-sm"
                    >
                      <CreditCard className="h-4 w-4" />
                      {isArabic
                        ? "إدخال بياناتي وإتمام الطلب"
                        : "Enter Details & Order"}
                    </button>
                  ) : (
                    <div className="mt-2 flex gap-2">
                      <button
                        type="button"
                        onClick={() => setCheckoutStep(false)}
                        className="rounded-2xl border border-white/15 px-4 py-3 text-xs font-bold"
                      >
                        {isArabic ? "رجوع" : "Back"}
                      </button>
                      <button
                        type="submit"
                        form="skin-vault-order-form"
                        className="flex-1 rounded-2xl bg-gradient-to-r from-[#CDA434] to-emerald-400 py-3 text-xs font-black text-slate-950 transition hover:opacity-95 sm:text-sm"
                      >
                        {isArabic ? "تأكيد وإرسال الطلب" : "Confirm Order"}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}