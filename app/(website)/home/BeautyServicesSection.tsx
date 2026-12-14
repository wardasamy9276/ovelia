"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ShoppingBag,
  Tag,
  CheckCircle2,
  X,
  ArrowUpLeft,
  ArrowUpRight,
  Palette,
} from "lucide-react";
import { useLanguage } from "@/app/context/LanguageContext";

export interface ServiceItem {
  number: string;
  icon: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  href: string;
}

export interface ServiceFeaturedProduct {
  sku: string;
  nameAr: string;
  nameEn: string;
  taglineAr: string;
  taglineEn: string;
  imageUrl: string;
  shadeLabelAr: string;
  shadeLabelEn: string;
  swatchHex: string;
  originalPriceEgp: number;
  discountPct: number;
}

export const services: ServiceItem[] = [
  {
    number: "01",
    icon: "✧",
    titleAr: "العناية بالبشرة",
    titleEn: "Skin Care",
    descAr: "اكتشفي حلول العناية بالبشرة لتعزيز نضارتك وإبراز جمالك الطبيعي.",
    descEn: "Discover skincare solutions to enhance your glow and natural beauty.",
    href: "/ar/beauty/skincare",
  },
  {
    number: "02",
    icon: "◈",
    titleAr: "الجمال الذكي",
    titleEn: "Smart Beauty",
    descAr: "تجربة تجميل مبتكرة تجمع بين الذكاء الاصطناعي وأحدث التقنيات.",
    descEn: "Innovative beauty experiences powered by AI and modern technology.",
    href: "/ar/gate/ai-tech",
  },
  {
    number: "03",
    icon: "❋",
    titleAr: "اكتشاف المنتجات",
    titleEn: "Product Discovery",
    descAr: "اكتشفي منتجات الجمال التي تناسب احتياجاتك وتفضيلاتك.",
    descEn: "Explore beauty products that match your needs and preferences.",
    href: "/ar/beauty",
  },
  {
    number: "04",
    icon: "✦",
    titleAr: "الواقع المعزز",
    titleEn: "Augmented Reality",
    descAr: "عيشي تجربة تفاعلية جديدة في عالم الجمال والتجميل.",
    descEn: "Enjoy a new interactive experience in the world of beauty.",
    href: "/ar/gate/ai-tech",
  },
  {
    number: "05",
    icon: "◎",
    titleAr: "تحليل البشرة",
    titleEn: "Skin Analysis",
    descAr: "اكتشفي احتياجات بشرتك من خلال تجربة تحليل ذكية.",
    descEn: "Discover your skin needs through an intelligent analysis experience.",
    href: "/ar/beauty",
  },
  {
    number: "06",
    icon: "♢",
    titleAr: "نصائح الجمال",
    titleEn: "Beauty Tips",
    descAr: "احصلي على أفكار ونصائح تساعدك في رحلة العناية بجمالك.",
    descEn: "Get ideas and tips to support your personal beauty journey.",
    href: "/ar/beauty",
  },
  {
    number: "07",
    icon: "❈",
    titleAr: "تقنيات التجميل",
    titleEn: "Beauty Technology",
    descAr: "تعرفي على أحدث الابتكارات والتقنيات في عالم التجميل.",
    descEn: "Discover the latest innovations and technologies in beauty.",
    href: "/ar/gate/ai-tech",
  },
  {
    number: "08",
    icon: "✺",
    titleAr: "تجربة ORVELIA",
    titleEn: "ORVELIA Experience",
    descAr: "استمتعي برحلة متكاملة تجمع بين الجمال والابتكار.",
    descEn: "Enjoy a complete journey combining beauty and innovation.",
    href: "/ar/beauty",
  },
];

const SERVICE_FEATURED_PRODUCTS: Record<string, ServiceFeaturedProduct> = {
  "01": {
    sku: "ORV-SK-101",
    nameAr: "كريم الذهب والهيالورونيك المرطب",
    nameEn: "24K Gold & Hyaluronic Cream",
    taglineAr: "ترطيب عميق 24 ساعة بلمسة ذهبية ناعمة لتعزيز نضارة البشرة.",
    taglineEn: "24-hour deep moisture with a soft golden finish for radiant skin.",
    imageUrl:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80",
    shadeLabelAr: "ذهبي شامبين",
    shadeLabelEn: "Champagne Gold",
    swatchHex: "#CDA434",
    originalPriceEgp: 950,
    discountPct: 20,
  },
  "02": {
    sku: "ORV-AI-202",
    nameAr: "سيروم الإشراقة الذكي بفيتامين سي",
    nameEn: "Smart Radiance Vitamin C Serum",
    taglineAr: "تركيبة مركزة مصممة لتوحيد الإشراقة وتنعيم ملمس البشرة.",
    taglineEn: "Concentrated serum formulated for even glow and smooth texture.",
    imageUrl:
      "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=900&q=80",
    shadeLabelAr: "عنبر مشرق",
    shadeLabelEn: "Bright Amber",
    swatchHex: "#F59E0B",
    originalPriceEgp: 840,
    discountPct: 25,
  },
  "03": {
    sku: "ORV-DS-303",
    nameAr: "ماسك الليل الكريستالي بالسكوالين",
    nameEn: "Squalane Crystal Night Mask",
    taglineAr: "عناية ليلية مكثفة تمنح البشرة ملمساً ناعماً ومظهراً منتعشاً.",
    taglineEn: "Overnight care leaving skin supple and refreshed by morning.",
    imageUrl:
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=900&q=80",
    shadeLabelAr: "زمرد ليلي",
    shadeLabelEn: "Night Emerald",
    swatchHex: "#10B981",
    originalPriceEgp: 1050,
    discountPct: 20,
  },
  "04": {
    sku: "ORV-AR-404",
    nameAr: "إكسير اللمعة التفاعلية للوجه",
    nameEn: "Interactive Glow Face Elixir",
    taglineAr: "لمسة مضيئة مثالية لتجربة الدرجات والظلال الطبيعية على البشرة.",
    taglineEn: "Luminous finish tailored for trying natural shades and tones.",
    imageUrl:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80",
    shadeLabelAr: "لؤلؤي شفاف",
    shadeLabelEn: "Clear Pearl",
    swatchHex: "#38BDF8",
    originalPriceEgp: 890,
    discountPct: 15,
  },
  "05": {
    sku: "ORV-SA-505",
    nameAr: "كريم السيراميد لتقوية حاجز البشرة",
    nameEn: "Ceramide Barrier Calm Cream",
    taglineAr: "مختار خصيصاً لدعم حاجز البشرة بعد تحليل احتياجات الترطيب.",
    taglineEn: "Selected to support skin barrier comfort after moisture analysis.",
    imageUrl:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80",
    shadeLabelAr: "زمردي مهدئ",
    shadeLabelEn: "Soothing Emerald",
    swatchHex: "#059669",
    originalPriceEgp: 880,
    discountPct: 15,
  },
  "06": {
    sku: "ORV-TP-606",
    nameAr: "غسول الإنزيمات والورد اللطيف",
    nameEn: "Velvet Enzyme Gentle Cleanser",
    taglineAr: "أساس الروتين اليومي النظيف للحفاظ على راحة البشرة وتوازنها.",
    taglineEn: "Daily gentle cleansing essential for balanced, comfortable skin.",
    imageUrl:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80",
    shadeLabelAr: "ندى وردي",
    shadeLabelEn: "Rose Dew",
    swatchHex: "#F43F5E",
    originalPriceEgp: 580,
    discountPct: 15,
  },
  "07": {
    sku: "ORV-TC-707",
    nameAr: "واقي شمس شفاف بإشراقة SPF50+",
    nameEn: "Invisible Glow Sun Shield SPF50+",
    taglineAr: "حماية يومية متطورة بقوام خفيف غير دهني ولمسة ناعمة.",
    taglineEn: "Modern daily UV shield with a weightless, non-greasy finish.",
    imageUrl:
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=80",
    shadeLabelAr: "شفاف مضيء",
    shadeLabelEn: "Clear Glow",
    swatchHex: "#FDE047",
    originalPriceEgp: 820,
    discountPct: 20,
  },
  "08": {
    sku: "ORV-EX-808",
    nameAr: "مجموعة ORVELIA الملكية للعناية",
    nameEn: "ORVELIA Royal Signature Care",
    taglineAr: "منتج مختار يجمع بين الفخامة الذهبية والعناية المتكاملة بالبشرة.",
    taglineEn: "Signature pick combining golden elegance with complete skin care.",
    imageUrl:
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=900&q=80",
    shadeLabelAr: "ذهب 24 قيراط",
    shadeLabelEn: "24K Gold",
    swatchHex: "#CDA434",
    originalPriceEgp: 1150,
    discountPct: 25,
  },
};

export default function BeautyServicesSection() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const [selectedServiceNumber, setSelectedServiceNumber] = useState<string | null>(
    null
  );
  const [addedSku, setAddedSku] = useState<string | null>(null);

  const activeService = useMemo(
    () => services.find((s) => s.number === selectedServiceNumber) ?? null,
    [selectedServiceNumber]
  );

  const activeProduct = useMemo(() => {
    if (!selectedServiceNumber) return null;
    return (
      SERVICE_FEATURED_PRODUCTS[selectedServiceNumber] ??
      SERVICE_FEATURED_PRODUCTS["01"]
    );
  }, [selectedServiceNumber]);

  const discountedPrice = useMemo(() => {
    if (!activeProduct) return 0;
    return Math.round(
      activeProduct.originalPriceEgp * (1 - activeProduct.discountPct / 100)
    );
  }, [activeProduct]);

  const handleOpenServiceProduct = (serviceNumber: string) => {
    setSelectedServiceNumber(serviceNumber);
    setAddedSku(null);
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative isolate overflow-hidden bg-[#F1F2F4] py-28 text-[#071A2F] transition-colors duration-500 dark:bg-[#030906] dark:text-white"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-40 -top-32 h-[450px] w-[450px] rounded-full bg-emerald-300/30 blur-[130px] dark:bg-emerald-950/20" />
        <div className="absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-green-400/25 blur-[130px] dark:bg-green-950/20" />
        <div className="absolute inset-0 bg-[radial-gradient(#059669_1px,transparent_1px)] bg-[size:32px_32px] opacity-[0.07] dark:bg-[radial-gradient(#064e3b_1px,transparent_1px)] dark:opacity-[0.04]" />
      </div>

      <div className="relative mx-auto max-w-[1450px] px-6 md:px-12 lg:px-16">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-emerald-500/30 bg-[#FAFAFA] px-5 py-3 shadow-md dark:border-emerald-900/40 dark:bg-[#06150E] dark:shadow-lg dark:shadow-black/40">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.8)]" />
            <span className="text-xs font-bold tracking-[2px] text-emerald-800 dark:text-emerald-400">
              {isArabic ? "اكتشفي خدماتنا" : "EXPLORE OUR SERVICES"}
            </span>
          </div>

          <h2 className="text-4xl font-black leading-tight md:text-5xl lg:text-6xl">
            {isArabic ? (
              <>
                عالم متكامل من
                <br />
                <span className="bg-gradient-to-l from-[#047857] via-[#059669] to-[#10b981] bg-clip-text text-transparent dark:from-emerald-400 dark:via-emerald-500 dark:to-teal-300">
                  الجمال والتكنولوجيا
                </span>
              </>
            ) : (
              <>
                A Complete World of
                <br />
                <span className="bg-gradient-to-r from-[#047857] via-[#059669] to-[#10b981] bg-clip-text text-transparent dark:from-emerald-400 dark:via-emerald-500 dark:to-teal-300">
                  Beauty & Technology
                </span>
              </>
            )}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-9 text-slate-600 dark:text-slate-400 md:text-lg">
            {isArabic
              ? "اكتشفي خدمات ORVELIA المبتكرة، حيث يلتقي عالم الجمال بالتكنولوجيا الحديثة لنقدم لك تجربة استثنائية."
              : "Explore ORVELIA's innovative services, where beauty meets modern technology to create an exceptional experience."}
          </p>
        </div>

        {/* 8 Services Cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const isSelected = selectedServiceNumber === service.number;
            return (
              <div
                key={service.number}
                onClick={() => handleOpenServiceProduct(service.number)}
                className={`group relative cursor-pointer overflow-hidden rounded-[28px] border p-8 transition-all duration-500 hover:-translate-y-3 ${
                  isSelected
                    ? "border-emerald-500 bg-white shadow-[0_25px_60px_rgba(5,150,105,0.18)] dark:border-emerald-400 dark:bg-[#081b14]"
                    : "border-emerald-500/20 bg-[#FAFAFA] shadow-[0_15px_45px_rgba(6,26,18,0.07)] hover:border-emerald-500 hover:shadow-[0_25px_60px_rgba(5,150,105,0.14)] dark:border-emerald-950/60 dark:bg-[#06120D] dark:shadow-[0_20px_50px_rgba(2,10,7,0.7)] dark:hover:border-emerald-600/50 dark:hover:bg-[#081812] dark:hover:shadow-[0_25px_60px_rgba(4,47,31,0.4)]"
                }`}
              >
                {/* Card Number */}
                <span className="absolute left-7 top-7 text-xs font-bold tracking-widest text-slate-400 transition-colors duration-300 group-hover:text-emerald-600 dark:text-emerald-600/70 dark:group-hover:text-emerald-400">
                  {service.number}
                </span>

                {/* Icon */}
                <div className="mb-9 flex h-20 w-20 items-center justify-center rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-[#061A12] via-[#0B291D] to-[#047857] text-4xl text-emerald-300 shadow-xl shadow-emerald-950/30 transition-all duration-500 group-hover:scale-0 group-hover:rotate-180 group-hover:opacity-0 dark:border-emerald-900/40 dark:from-[#04120D] dark:via-[#071F16] dark:to-[#022c22] dark:text-emerald-300 dark:shadow-black/60">
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="mb-4 text-xl font-black text-[#071A2F] transition-colors duration-300 group-hover:text-emerald-700 dark:text-slate-100 dark:group-hover:text-emerald-300">
                  {isArabic ? service.titleAr : service.titleEn}
                </h3>

                {/* Description */}
                <p className="min-h-[100px] text-sm leading-8 text-slate-600 transition-colors duration-300 group-hover:text-slate-700 dark:text-slate-400 dark:group-hover:text-slate-300">
                  {isArabic ? service.descAr : service.descEn}
                </p>

                {/* Discover More Trigger */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenServiceProduct(service.number);
                  }}
                  className="mt-7 inline-flex items-center gap-3 text-sm font-bold text-emerald-800 transition-all duration-300 group-hover:gap-5 group-hover:text-emerald-600 dark:text-emerald-400 dark:group-hover:text-emerald-300"
                >
                  <span>{isArabic ? "اكتشفي المزيد" : "Discover More"}</span>
                  <span className="text-lg">{isArabic ? "←" : "→"}</span>
                </button>

                {/* Hover Glow */}
                <div className="pointer-events-none absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-emerald-500/0 blur-[60px] transition-all duration-500 group-hover:bg-emerald-500/10" />

                {/* Top Line */}
                <div className="absolute left-0 top-0 h-1 w-0 bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </div>

        {/* Featured Product Card Shown When Clicking Discover More */}
        <AnimatePresence mode="wait">
          {activeService && activeProduct && (
            <motion.div
              key={activeService.number}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="mt-12 overflow-hidden rounded-[32px] border border-emerald-500/30 bg-[#FAFAFA] p-6 shadow-2xl dark:border-emerald-800/50 dark:bg-[#06120D] md:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-emerald-500/15 pb-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-5 w-5 text-emerald-500" />
                  <span className="text-xs font-extrabold tracking-wider text-emerald-700 dark:text-emerald-400">
                    {isArabic
                      ? `المنتج المختار لقسم: ${activeService.titleAr}`
                      : `Featured Product for: ${activeService.titleEn}`}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedServiceNumber(null)}
                  className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-200/60 dark:border-emerald-900 dark:text-slate-300 dark:hover:bg-emerald-950/60 sm:self-auto"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>{isArabic ? "إغلاق الكارت" : "Close Card"}</span>
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
                {/* Product Image */}
                <div className="relative h-64 overflow-hidden rounded-2xl border border-emerald-500/20 bg-black/20 lg:col-span-4">
                  <img
                    src={activeProduct.imageUrl}
                    alt={isArabic ? activeProduct.nameAr : activeProduct.nameEn}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 start-3 inline-flex items-center gap-1 rounded-full bg-rose-600 px-3 py-1 text-xs font-black text-white shadow">
                    <Tag className="h-3.5 w-3.5" />-{activeProduct.discountPct}%
                  </span>
                </div>

                {/* Product Details */}
                <div className="space-y-4 lg:col-span-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                      {activeProduct.sku}
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CDA434]/40 bg-[#CDA434]/10 px-3 py-1 text-xs font-extrabold text-[#9A7416] dark:text-[#CDA434]">
                      <Palette className="h-3.5 w-3.5" />
                      <span
                        className="h-3 w-3 rounded-full border border-black/20"
                        style={{ backgroundColor: activeProduct.swatchHex }}
                      />
                      <span>
                        {isArabic
                          ? activeProduct.shadeLabelAr
                          : activeProduct.shadeLabelEn}
                      </span>
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-[#071A2F] dark:text-white sm:text-3xl">
                    {isArabic ? activeProduct.nameAr : activeProduct.nameEn}
                  </h3>

                  <p className="text-sm leading-8 text-slate-600 dark:text-slate-300 sm:text-base">
                    {isArabic
                      ? activeProduct.taglineAr
                      : activeProduct.taglineEn}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-emerald-500/15 pt-5">
                    <div>
                      <span className="text-xs font-bold text-slate-400 line-through">
                        {activeProduct.originalPriceEgp}{" "}
                        {isArabic ? "ج.م" : "EGP"}
                      </span>
                      <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                        {discountedPrice} {isArabic ? "ج.م" : "EGP"}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setAddedSku(activeProduct.sku)}
                        className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#CDA434] to-emerald-500 px-5 py-3 text-xs font-black text-slate-950 shadow-lg transition hover:opacity-95 sm:text-sm"
                      >
                        {addedSku === activeProduct.sku ? (
                          <>
                            <CheckCircle2 className="h-4 w-4" />
                            <span>
                              {isArabic ? "تمت الإضافة" : "Added"}
                            </span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-4 w-4" />
                            <span>
                              {isArabic ? "إضافة المنتج" : "Add Product"}
                            </span>
                          </>
                        )}
                      </button>

                      {/* <Link
                        href={
                          isArabic
                            ? activeService.href
                            : activeService.href.replace("/ar/", "/en/")
                        }
                        className="inline-flex items-center gap-1.5 rounded-2xl border border-emerald-600/30 bg-emerald-500/10 px-5 py-3 text-xs font-black text-emerald-800 transition hover:bg-emerald-500/20 dark:text-emerald-300 sm:text-sm"
                      >
                        <span>
                          {isArabic ? "فتح صفحة القسم" : "Open Section"}
                        </span>
                        {isArabic ? (
                          <ArrowUpLeft className="h-4 w-4" />
                        ) : (
                          <ArrowUpRight className="h-4 w-4" />
                        )}
                      </Link> */}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Message */}
        <div className="mt-16 text-center">
          <p className="text-sm font-bold tracking-wide text-emerald-800 dark:text-emerald-500/80">
            {isArabic
              ? "ORVELIA — حيث يلتقي الجمال بالابتكار"
              : "ORVELIA — WHERE BEAUTY MEETS INNOVATION"}
          </p>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="absolute bottom-0 h-px w-full bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent dark:via-emerald-800/50" />
    </section>
  );
}