"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Play,
  Pause,
  Wand2,
  ScanFace,
  Droplets,
  ShoppingBag,
  Palette,
  CheckCircle2,
  ArrowUpLeft,
  ArrowUpRight,
  Layers,
  Clock,
  ShieldCheck,
  SlidersHorizontal,
  SunMedium,
  MoonStar,
} from "lucide-react";
import { useLanguage } from "@/app/context/LanguageContext";

export interface ExperienceMetric {
  labelAr: string;
  labelEn: string;
  value: string;
}

export interface ExperienceSlide {
  id: string;
  stepNumber: string;
  badgeAr: string;
  badgeEn: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  deepDiveAr: string;
  deepDiveEn: string;
  protocolAr: string;
  protocolEn: string;
  highlightsAr: string[];
  highlightsEn: string[];
  metrics: ExperienceMetric[];
  imageUrl: string;
  accentHex: string;
  ctaLabelAr: string;
  ctaLabelEn: string;
  ctaHrefAr: string;
  ctaHrefEn: string;
}

const EXPERIENCE_SLIDES: ExperienceSlide[] = [
  {
    id: "virtual-tryon",
    stepNumber: "01",
    badgeAr: "التجربة التفاعلية • AR & SHADE STUDIO",
    badgeEn: "INTERACTIVE STUDIO • AR & SHADES",
    titleAr: "معاينة عميقة للدرجات واللمعة على البشرة",
    titleEn: "Deep Preview of Shades & Glow on Skin",
    subtitleAr:
      "اختبري كيف تتفاعل درجات ORVELIA الذهبية واللؤلؤية والوردية مع الإضاءة المختلفة قبل إضافة المنتج للسلة.",
    subtitleEn:
      "Test how ORVELIA's golden, pearl, and rose shades respond across lighting moods before adding to your bag.",
    deepDiveAr:
      "تم تصميم نظام المعاينة ليوضح الفرق بين اللمعة الشفافة الناعمة والملمس الدافئ المتوازن، مما يساعدكِ على اختيار الدرجة الأقرب للون بشرتكِ الحقيقي دون تخمين.",
    deepDiveEn:
      "Designed to clarify subtle shifts between sheer luminous finishes and warm balanced tones so you pick your true match with confidence.",
    protocolAr:
      "استخدمي أزرار المعاينة لمقارنة الإضاءة ثم انتقلي لمركز الوجه لتجربة الخيارات والكميات.",
    protocolEn:
      "Use the lighting buttons to compare finishes, then open Face Center to explore options and quantities.",
    highlightsAr: [
      "مقارنة مباشرة بين اللمعة الذهبية الشامبين والصفاء اللؤلؤي",
      "توضيح تأثير الإضاءة على مظهر اللمعة قبل الشراء",
      "ربط مباشر بمركز الوجه لاختيار الدرجة والكمية",
    ],
    highlightsEn: [
      "Direct comparison between champagne gold glow and pearl clarity",
      "Clear lighting shift preview before placing an order",
      "Direct jump to Face Center to choose shade and quantity",
    ],
    metrics: [
      { labelAr: "تنوع الدرجات", labelEn: "Shade Tones", value: "12+" },
      { labelAr: "سرعة المعاينة", labelEn: "Preview Speed", value: "Instant" },
      { labelAr: "دقة المطابقة", labelEn: "Match Clarity", value: "98%" },
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=85",
    accentHex: "#CDA434",
    ctaLabelAr: "افتحي مركز الوجه",
    ctaLabelEn: "Open Face Center",
    ctaHrefAr: "/ar/beauty/face",
    ctaHrefEn: "/en/beauty/face",
  },
  {
    id: "skin-analysis",
    stepNumber: "02",
    badgeAr: "الذكاء التجميلي • SKIN ROUTINE ARCHITECTURE",
    badgeEn: "SMART BEAUTY • ROUTINE ARCHITECTURE",
    titleAr: "بناء روتين عناية متوازن حسب نوع البشرة",
    titleEn: "Structured Routine Architecture by Skin Type",
    subtitleAr:
      "ترتيب منطقي للخطوات اليومية والليلية يراعي احتياجات البشرة الجافة، المختلطة، الدهنية، والحساسة.",
    subtitleEn:
      "Logical AM and PM step sequencing tailored for dry, combination, oily, and sensitive skin needs.",
    deepDiveAr:
      "بدلاً من تكديس منتجات متعارضة، يركز نظام ORVELIA على تسلسل واضح: تنظيف لطيف، سيروم مركز أو ترطيب عميق، ثم حماية أو ترميم ليلي متكامل.",
    deepDiveEn:
      "Instead of overlapping formulas, ORVELIA organizes a clear sequence: gentle cleansing, targeted serum or deep hydration, followed by daytime protection or overnight repair.",
    protocolAr:
      "ابدئي بتحديد نوع البشرة الرئيسي في قسم العناية بالبشرة لتصفية المنتجات المناسبة.",
    protocolEn:
      "Start by selecting your primary skin type in Skin Care to filter matching formulas.",
    highlightsAr: [
      "فصل واضح بين خطوات الصباح (AM) والليل (PM) والعلاج المركز",
      "مراعاة حساسية البشرة وتوازن الرطوبة دون إثقال",
      "تسهيل اختيار المنتجات المناسبة لكل مرحلة من الروتين",
    ],
    highlightsEn: [
      "Clear separation across AM, PM, and targeted care steps",
      "Respects sensitivity and moisture balance without heaviness",
      "Streamlines product selection for every routine stage",
    ],
    metrics: [
      { labelAr: "أنواع البشرة", labelEn: "Skin Profiles", value: "4 Types" },
      { labelAr: "مراحل الروتين", labelEn: "Routine Phases", value: "AM / PM" },
      { labelAr: "تركيز المكونات", labelEn: "Formula Focus", value: "Targeted" },
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1200&q=85",
    accentHex: "#10B981",
    ctaLabelAr: "استكشفي العناية بالبشرة",
    ctaLabelEn: "Explore Skin Care",
    ctaHrefAr: "/ar/beauty/skincare",
    ctaHrefEn: "/en/beauty/skincare",
  },
  {
    id: "morning-ritual",
    stepNumber: "03",
    badgeAr: "الروتين الصباحي • DAYTIME RADIANCE & SPF",
    badgeEn: "MORNING RITUAL • DAYTIME RADIANCE & SPF",
    titleAr: "إشراقة نهارية خفيفة وحماية يومية متكاملة",
    titleEn: "Weightless Daytime Glow & Daily UV Shield",
    subtitleAr:
      "خطوات صباحية سريعة تمنح البشرة نضارة فورية وقواماً مريحاً يثبت عليه المكياج دون تكتل أو دهون زائدة.",
    subtitleEn:
      "Fast morning steps delivering immediate freshness and a comfortable base that wears smoothly under makeup.",
    deepDiveAr:
      "يركز روتين الصباح على مضادات الأكسدة مثل فيتامين سي، الترطيب الخفيف، والواقي الشمسي الشفاف للحفاظ على صفاء البشرة أثناء التعرض اليومي للضوء.",
    deepDiveEn:
      "Morning care centers on vitamin C antioxidants, light hydration, and sheer sun protection to keep skin clear throughout daily light exposure.",
    protocolAr:
      "طبّقي السيروم ثم المرطب الخفيف ثم واقي الشمس قبل الخروج بـ 15 دقيقة.",
    protocolEn:
      "Apply serum, light moisturizer, then sun shield 15 minutes before heading out.",
    highlightsAr: [
      "قوام سريع الامتصاص يناسب ساعات النهار المزدحمة",
      "إشراقة طبيعية تحافظ على توازن البشرة طوال اليوم",
      "توافق مثالي مع روتين الجمال اليومي",
    ],
    highlightsEn: [
      "Fast-absorbing textures tailored for busy daylight hours",
      "Natural radiance maintaining skin comfort all day",
      "Seamless fit with daily beauty routines",
    ],
    metrics: [
      { labelAr: "مدة التطبيق", labelEn: "Prep Time", value: "3 Min" },
      { labelAr: "الحماية اليومية", labelEn: "Daily Shield", value: "SPF50+" },
      { labelAr: "الملمس النهائي", labelEn: "Finish Feel", value: "Weightless" },
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1200&q=85",
    accentHex: "#FBBF24",
    ctaLabelAr: "تصفحي منتجات الصباح",
    ctaLabelEn: "Browse Morning Care",
    ctaHrefAr: "/ar/beauty/skincare",
    ctaHrefEn: "/en/beauty/skincare",
  },
  {
    id: "night-recovery",
    stepNumber: "04",
    badgeAr: "العناية الليلية • OVERNIGHT RESTORATION",
    badgeEn: "NIGHT RECOVERY • OVERNIGHT RESTORATION",
    titleAr: "ترميم ليلي عميق ونعومة واضحة عند الاستيقاظ",
    titleEn: "Deep Overnight Renewal & Morning Softness",
    subtitleAr:
      "تركيبات ليلية مغذية بالسكوالين والسيراميد والهيالورونيك لدعم راحة البشرة وتجديد نضارتها أثناء النوم.",
    subtitleEn:
      "Overnight blends with squalane, ceramides, and hyaluronic acid to comfort skin and restore radiance while you rest.",
    deepDiveAr:
      "خلال الليل تزداد قابلية البشرة للاستفادة من المكونات المرطبة والمهدئة؛ لذلك توفر تركيبات ORVELIA الليلية طبقة عناية متوازنة تحبس الرطوبة بلطف.",
    deepDiveEn:
      "At night, skin is primed for hydrating and calming care; ORVELIA's evening formulas lock in moisture gently without feeling heavy.",
    protocolAr:
      "استخدمي الغسول اللطيف مساءً ثم ضعي الماسك أو الكريم الليلي كخطوة ختامية.",
    protocolEn:
      "Cleanse gently in the evening, then apply the night mask or cream as your final step.",
    highlightsAr: [
      "تغذية مركزة تدعم مرونة البشرة ونعومتها",
      "ترطيب متواصل يقلل من الإحساس بالجفاف الصباحي",
      "مناسبة لختام روتين العناية اليومي بهدوء",
    ],
    highlightsEn: [
      "Concentrated nourishment supporting skin suppleness",
      "Sustained moisture easing morning dryness",
      "Ideal calming finale to your evening routine",
    ],
    metrics: [
      { labelAr: "فترة العناية", labelEn: "Night Window", value: "8 Hours" },
      { labelAr: "دعم الحاجز", labelEn: "Barrier Care", value: "Ceramides" },
      { labelAr: "نعومة الصباح", labelEn: "Morning Glow", value: "High" },
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=1200&q=85",
    accentHex: "#38BDF8",
    ctaLabelAr: "اكتشفي العناية الليلية",
    ctaLabelEn: "Explore Night Care",
    ctaHrefAr: "/ar/beauty",
    ctaHrefEn: "/en/beauty",
  },
  {
    id: "luxury-formulas",
    stepNumber: "05",
    badgeAr: "تركيبات ORVELIA • 24K GOLD & ACTIVES",
    badgeEn: "ORVELIA FORMULAS • 24K GOLD & ACTIVES",
    titleAr: "عمق الترطيب وفخامة القوام الحريري",
    titleEn: "Deep Hydration & Silky Formula Craft",
    subtitleAr:
      "توليفات مدروسة تجمع بين الهيالورونيك، السكوالين، السيراميد، وفيتامين سي لمنح البشرة نعومة ومرونة.",
    subtitleEn:
      "Curated blends of hyaluronic acid, squalane, ceramides, and vitamin C for supple, radiant skin.",
    deepDiveAr:
      "نوازن بين القوام السريع الامتصاص والترطيب المستمر حتى تشعر البشرة بالراحة والامتلاء سواء في الأجواء الجافة أو أثناء اليوم.",
    deepDiveEn:
      "Balancing fast absorption with lasting hydration so skin stays comfortable and supple in dry air or busy days.",
    protocolAr:
      "تصفحي كامل الكتالوج لاستعراض الأحجام (ml) ونسب الخصم والدرجات المتاحة لكل منتج.",
    protocolEn:
      "Browse the full catalog to inspect volumes (ml), discounts, and available shades per item.",
    highlightsAr: [
      "قوام ناعم يمتص بسرعة ويترك البشرة مريحة",
      "ترطيب متدرج يدعم مرونة البشرة وإشراقتها الطبيعية",
      "تنوع بين السيرومات، الكريمات، الماسكات، والواقيات",
    ],
    highlightsEn: [
      "Smooth texture that absorbs quickly with zero heavy residue",
      "Sustained hydration supporting elasticity and natural glow",
      "Full range across serums, creams, masks, and sun care",
    ],
    metrics: [
      { labelAr: "عدد الموديلات", labelEn: "Catalog Models", value: "30+" },
      { labelAr: "ثبات الترطيب", labelEn: "Moisture Feel", value: "24h" },
      { labelAr: "فئات العناية", labelEn: "Care Categories", value: "5 Lines" },
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=85",
    accentHex: "#34D399",
    ctaLabelAr: "تصفحي كل الأقسام",
    ctaLabelEn: "Browse All Sections",
    ctaHrefAr: "/ar/beauty",
    ctaHrefEn: "/en/beauty",
  },
  {
    id: "live-concierge",
    stepNumber: "06",
    badgeAr: "مرافقة شخصية • LIVE SUPPORT & ORDERS",
    badgeEn: "PERSONAL CONCIERGE • LIVE SUPPORT",
    titleAr: "متابعة حية ودعم ذكي في كل خطوة",
    titleEn: "Live Guidance & Smart Support at Every Step",
    subtitleAr:
      "تواصلي مباشرة مع فريق الموقع لمتابعة طلباتكِ، الاستفسار عن الدرجات، أو فتح تذكرة دعم بكود تتبع.",
    subtitleEn:
      "Chat live with our team to track orders, ask about shades, or submit a ticket with a tracking ID.",
    deepDiveAr:
      "كل استفسار أو طلب يمكن متابعته بوضوح مع إشعارات فورية وسجل محادثة حقيقي يربط العميلة بالمسؤول مباشرة.",
    deepDiveEn:
      "Every inquiry and order is handled clearly with real-time updates and a live conversation thread connecting customer and admin.",
    protocolAr:
      "انتقلي إلى مركز الدعم الذكي لبدء محادثة مباشرة أو إرسال تذكرة جديدة.",
    protocolEn:
      "Head to Smart Support to start a live chat or submit a new support ticket.",
    highlightsAr: [
      "محادثة فورية حقيقية بين العميلة وإدارة الموقع",
      "إنشاء تذاكر دعم منظمة مع كود مرجعي فوري",
      "تجربة متكاملة باللغتين العربية والإنجليزية",
    ],
    highlightsEn: [
      "Real-time live chat between customer and site admin",
      "Structured support tickets with an instant reference ID",
      "Seamless experience in both Arabic and English",
    ],
    metrics: [
      { labelAr: "التواصل المباشر", labelEn: "Live Channel", value: "Realtime" },
      { labelAr: "تذاكر الدعم", labelEn: "Ticket ID", value: "Instant" },
      { labelAr: "اللغات المدعومة", labelEn: "Languages", value: "AR / EN" },
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=85",
    accentHex: "#F59E0B",
    ctaLabelAr: "تواصلي مع الدعم الذكي",
    ctaLabelEn: "Open Smart Support",
    ctaHrefAr: "/support",
    ctaHrefEn: "/support",
  },
];

const DEMO_FINISH_SWATCHES = [
  {
    id: "sw-gold",
    labelAr: "لمعة ذهبية",
    labelEn: "Golden Glow",
    hex: "#CDA434",
    glow: "rgba(205, 164, 52, 0.32)",
  },
  {
    id: "sw-emerald",
    labelAr: "انتعاش زمردي",
    labelEn: "Emerald Dew",
    hex: "#10B981",
    glow: "rgba(16, 185, 129, 0.32)",
  },
  {
    id: "sw-pearl",
    labelAr: "صفاء لؤلؤي",
    labelEn: "Pearl Radiance",
    hex: "#38BDF8",
    glow: "rgba(56, 189, 248, 0.32)",
  },
];

export default function OrveliaExperiencePresentation() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [selectedSwatch, setSelectedSwatch] = useState(DEMO_FINISH_SWATCHES[0]);
  const [showDeepNotes, setShowDeepNotes] = useState<boolean>(true);

  const totalSlides = EXPERIENCE_SLIDES.length;
  const currentSlide = EXPERIENCE_SLIDES[activeIndex];

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, 5500);
    return () => clearInterval(timer);
  }, [isAutoPlaying, totalSlides]);

  const goToPage = (index: number) => {
    const safeIndex = ((index % totalSlides) + totalSlides) % totalSlides;
    setActiveIndex(safeIndex);
  };

  const pageNumbers = useMemo(
    () => Array.from({ length: totalSlides }, (_, idx) => idx + 1),
    [totalSlides]
  );

  const renderSlideIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Wand2 className="h-4 w-4" />;
      case 1:
        return <ScanFace className="h-4 w-4" />;
      case 2:
        return <SunMedium className="h-4 w-4" />;
      case 3:
        return <MoonStar className="h-4 w-4" />;
      case 4:
        return <Droplets className="h-4 w-4" />;
      default:
        return <ShoppingBag className="h-4 w-4" />;
    }
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative isolate overflow-hidden rounded-3xl border border-emerald-500/20 bg-[#f8fcfb] p-6 text-[#102c2b] shadow-2xl transition-colors duration-500 dark:border-[#CDA434]/35 dark:bg-[#000b18] dark:text-white sm:p-8 lg:p-10"
    >
      {/* Ambient Background Glow */}
      <div
        className="pointer-events-none absolute -top-28 -end-28 h-96 w-96 rounded-full blur-[130px] transition-all duration-700"
        style={{ backgroundColor: selectedSwatch.glow }}
      />
      <div className="pointer-events-none absolute -bottom-28 -start-28 h-96 w-96 rounded-full bg-emerald-300/25 blur-[130px] dark:bg-emerald-500/15" />

      {/* Header & Top Controls */}
      <div className="relative flex flex-col justify-between gap-5 border-b border-gray-200 pb-7 dark:border-white/10 lg:flex-row lg:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-white/80 px-3.5 py-1 text-xs font-black text-emerald-700 backdrop-blur-xl dark:border-[#CDA434]/45 dark:bg-[#CDA434]/10 dark:text-[#CDA434]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {isArabic
                ? "ORVELIA DEEP EXPERIENCE • استكشفي التجربة بتعمق"
                : "ORVELIA DEEP EXPERIENCE PRESENTATION"}
            </span>
          </span>

          <h2 className="mt-3 text-2xl font-black sm:text-4xl">
            {isArabic
              ? "رحلة متكاملة تجمع بين الجمال والتقنية"
              : "A Complete Journey of Beauty & Technology"}
          </h2>

          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-gray-600 dark:text-slate-300 sm:text-sm">
            {isArabic
              ? "استعرضي المحطات الست لتجربة ORVELIA بالتفصيل مع مؤشرات الأداء، بروتوكول الاستخدام، وترقيم الصفحات الكامل."
              : "Explore all six ORVELIA experience stages in depth with key metrics, usage protocols, and full pagination."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowDeepNotes((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-gray-300 bg-white/80 px-4 py-2.5 text-xs font-extrabold text-gray-800 transition hover:border-emerald-500 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-[#CDA434]/50"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-emerald-600 dark:text-[#CDA434]" />
            <span>
              {showDeepNotes
                ? isArabic
                  ? "إخفاء التفاصيل العميقة"
                  : "Hide Deep Notes"
                : isArabic
                ? "إظهار التفاصيل العميقة"
                : "Show Deep Notes"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-2xl border px-4 py-2.5 text-xs font-extrabold transition ${
              isAutoPlaying
                ? "border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:border-emerald-400 dark:text-emerald-300"
                : "border-gray-300 bg-white/80 text-gray-800 hover:border-emerald-500 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-[#CDA434]/50"
            }`}
          >
            {isAutoPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>{isArabic ? "إيقاف العرض" : "Pause"}</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-emerald-600 dark:text-[#CDA434]" />
                <span>{isArabic ? "تشغيل تلقائي" : "Auto-Play"}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Stage Stepper Tabs */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {EXPERIENCE_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => goToPage(idx)}
              className={`flex items-center gap-3 rounded-2xl border p-4 text-start transition ${
                isCurrent
                  ? "border-emerald-500 bg-white shadow-lg dark:border-[#CDA434] dark:bg-[#CDA434]/15"
                  : "border-gray-200/80 bg-white/70 hover:border-emerald-500/40 dark:border-white/10 dark:bg-[#020202]/75 dark:hover:border-white/25"
              }`}
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-black ${
                  isCurrent
                    ? "bg-emerald-500 text-white dark:bg-[#CDA434] dark:text-slate-950"
                    : "bg-gray-100 text-gray-700 dark:bg-white/5 dark:text-slate-300"
                }`}
              >
                {slide.stepNumber}
              </span>
              <div className="min-w-0">
                <div className="truncate text-xs font-black text-gray-900 dark:text-white sm:text-sm">
                  {isArabic ? slide.titleAr : slide.titleEn}
                </div>
                <div className="mt-0.5 flex items-center gap-1 text-[11px] font-bold text-gray-500 dark:text-slate-400">
                  {renderSlideIcon(idx)}
                  <span className="truncate">
                    {isArabic
                      ? `صفحة ${idx + 1} من ${totalSlides}`
                      : `Page ${idx + 1} of ${totalSlides}`}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Presentation Stage */}
      <div className="mt-7 overflow-hidden rounded-3xl border border-gray-200/90 bg-white/85 p-6 dark:border-white/10 dark:bg-[#020202]/90 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12"
          >
            {/* Left / Right Visual Card + Metrics */}
            <div className="space-y-4 lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 dark:border-white/15 dark:bg-black/50">
                <div className="relative h-72 sm:h-80">
                  <img
                    src={currentSlide.imageUrl}
                    alt={isArabic ? currentSlide.titleAr : currentSlide.titleEn}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 mix-blend-soft-light transition-all duration-500"
                    style={{ backgroundColor: selectedSwatch.hex }}
                  />

                  <span className="absolute top-3 start-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1 text-[11px] font-black text-[#CDA434] backdrop-blur-md">
                    <span>{currentSlide.stepNumber}</span>
                    <span>•</span>
                    <span>
                      {isArabic ? currentSlide.badgeAr : currentSlide.badgeEn}
                    </span>
                  </span>
                </div>

                {/* Interactive Lighting Swatches */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-[#000b18]">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-gray-700 dark:text-slate-300">
                    <Palette className="h-3.5 w-3.5 text-emerald-600 dark:text-[#CDA434]" />
                    <span>
                      {isArabic ? "معاينة الإضاءة:" : "Lighting Preview:"}
                    </span>
                  </span>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {DEMO_FINISH_SWATCHES.map((sw) => {
                      const active = sw.id === selectedSwatch.id;
                      return (
                        <button
                          key={sw.id}
                          type="button"
                          onClick={() => setSelectedSwatch(sw)}
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-extrabold transition ${
                            active
                              ? "border-emerald-500 bg-emerald-500/15 text-gray-900 dark:border-[#CDA434] dark:bg-[#CDA434]/20 dark:text-white"
                              : "border-gray-200 bg-gray-50 text-gray-600 hover:text-gray-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-400 dark:hover:text-white"
                          }`}
                        >
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: sw.hex }}
                          />
                          <span>{isArabic ? sw.labelAr : sw.labelEn}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 3 Key Metrics */}
              <div className="grid grid-cols-3 gap-2.5">
                {currentSlide.metrics.map((metric) => (
                  <div
                    key={metric.labelEn}
                    className="rounded-2xl border border-gray-200 bg-white p-3 text-center dark:border-white/10 dark:bg-[#000b18]"
                  >
                    <div className="text-sm font-black text-emerald-600 dark:text-[#CDA434] sm:text-base">
                      {metric.value}
                    </div>
                    <div className="mt-0.5 text-[10px] font-bold text-gray-500 dark:text-slate-400">
                      {isArabic ? metric.labelAr : metric.labelEn}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right / Left Deep Content & CTA */}
            <div className="space-y-5 lg:col-span-7">
              <div
                className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-black"
                style={{
                  borderColor: `${currentSlide.accentHex}66`,
                  color: currentSlide.accentHex,
                  backgroundColor: `${currentSlide.accentHex}15`,
                }}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>
                  {isArabic ? currentSlide.badgeAr : currentSlide.badgeEn}
                </span>
              </div>

              <h3 className="text-2xl font-black leading-snug sm:text-3xl">
                {isArabic ? currentSlide.titleAr : currentSlide.titleEn}
              </h3>

              <p className="text-sm leading-relaxed text-gray-700 dark:text-slate-200 sm:text-base">
                {isArabic
                  ? currentSlide.subtitleAr
                  : currentSlide.subtitleEn}
              </p>

              {showDeepNotes && (
                <div className="space-y-3 rounded-2xl border border-gray-200 bg-gray-50/90 p-4 dark:border-white/10 dark:bg-[#000b18]/90">
                  <div className="flex items-center gap-1.5 text-xs font-black text-emerald-700 dark:text-emerald-400">
                    <ShieldCheck className="h-4 w-4" />
                    <span>
                      {isArabic ? "تحليل معمّق للتجربة:" : "Deep Experience Note:"}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-gray-600 dark:text-slate-300 sm:text-sm">
                    {isArabic
                      ? currentSlide.deepDiveAr
                      : currentSlide.deepDiveEn}
                  </p>
                  <div className="flex items-start gap-2 border-t border-gray-200 pt-3 text-xs font-bold text-emerald-800 dark:border-white/10 dark:text-[#CDA434]">
                    <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>
                      {isArabic
                        ? currentSlide.protocolAr
                        : currentSlide.protocolEn}
                    </span>
                  </div>
                </div>
              )}

              <ul className="space-y-2.5 pt-1">
                {(isArabic
                  ? currentSlide.highlightsAr
                  : currentSlide.highlightsEn
                ).map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-xs font-bold text-gray-700 dark:text-slate-200 sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 border-t border-gray-200 pt-5 dark:border-white/10">
                <Link
                  href={
                    isArabic
                      ? currentSlide.ctaHrefAr
                      : currentSlide.ctaHrefEn
                  }
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3 text-xs font-black text-white shadow-lg transition hover:opacity-95 dark:from-[#CDA434] dark:to-emerald-400 dark:text-slate-950 sm:text-sm"
                >
                  <span>
                    {isArabic
                      ? currentSlide.ctaLabelAr
                      : currentSlide.ctaLabelEn}
                  </span>
                  {isArabic ? (
                    <ArrowUpLeft className="h-4 w-4" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4" />
                  )}
                </Link>

                <button
                  type="button"
                  onClick={() => goToPage(activeIndex + 1)}
                  className="rounded-2xl border border-gray-300 bg-white px-5 py-3 text-xs font-extrabold text-gray-800 transition hover:border-emerald-500 hover:text-emerald-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-[#CDA434]/50 dark:hover:text-white sm:text-sm"
                >
                  {isArabic ? "الصفحة التالية" : "Next Page"}
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Full Pagination Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-6 dark:border-white/10 sm:flex-row">
          <div className="text-xs font-bold text-gray-500 dark:text-slate-400">
            {isArabic
              ? `عرض الصفحة ${activeIndex + 1} من إجمالي ${totalSlides} صفحات`
              : `Showing Page ${activeIndex + 1} of ${totalSlides}`}
          </div>

          <nav
            aria-label="Presentation Pagination"
            className="flex items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => goToPage(activeIndex - 1)}
              aria-label={isArabic ? "الصفحة السابقة" : "Previous page"}
              className="inline-flex items-center gap-1 rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs font-extrabold text-gray-800 transition hover:border-emerald-500 hover:text-emerald-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-[#CDA434] dark:hover:text-[#CDA434]"
            >
              {isArabic ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">
                {isArabic ? "السابق" : "Prev"}
              </span>
            </button>

            {pageNumbers.map((pageNum) => {
              const pageIdx = pageNum - 1;
              const isActivePage = pageIdx === activeIndex;
              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => goToPage(pageIdx)}
                  aria-current={isActivePage ? "page" : undefined}
                  className={`h-9 w-9 rounded-xl font-mono text-xs font-black transition ${
                    isActivePage
                      ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md dark:from-[#CDA434] dark:to-emerald-400 dark:text-slate-950"
                      : "border border-gray-200 bg-white text-gray-700 hover:border-emerald-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-white/25 dark:hover:text-white"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => goToPage(activeIndex + 1)}
              aria-label={isArabic ? "الصفحة التالية" : "Next page"}
              className="inline-flex items-center gap-1 rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs font-extrabold text-gray-800 transition hover:border-emerald-500 hover:text-emerald-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-[#CDA434] dark:hover:text-[#CDA434]"
            >
              <span className="hidden sm:inline">
                {isArabic ? "التالي" : "Next"}
              </span>
              {isArabic ? (
                <ChevronLeft className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </button>
          </nav>
        </div>
      </div>
    </section>
  );
}