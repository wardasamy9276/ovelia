"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Sun,
  Moon,
  Droplets,
  ShoppingBag,
  Tag,
  CheckCircle2,
  Plus,
  Minus,
  Trash2,
  X,
  UserCheck,
  Search,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/app/context/LanguageContext";

export type FaceSkinType = "all" | "dry" | "combination" | "oily" | "sensitive";
export type FaceRoutineTime = "all" | "am" | "pm" | "treatment";

export interface FaceFinishOption {
  id: string;
  code: string;
  labelAr: string;
  labelEn: string;
  swatchHex: string;
  glowHex: string;
}

export interface FaceCenterProduct {
  id: number;
  sku: string;
  nameAr: string;
  nameEn: string;
  stepAr: string;
  stepEn: string;
  routine: Exclude<FaceRoutineTime, "all">;
  skinTypes: Exclude<FaceSkinType, "all">[];
  benefitAr: string;
  benefitEn: string;
  imageUrl: string;
  volumeMl: number;
  originalPriceEgp: number;
  discountPct: number;
  finishes: FaceFinishOption[];
}

interface FaceCartItem {
  key: string;
  product: FaceCenterProduct;
  finish: FaceFinishOption;
  finalUnitPriceEgp: number;
  qty: number;
}

export const DEFAULT_FACE_CENTER_PRODUCTS: FaceCenterProduct[] = [
  {
    id: 201,
    sku: "ORV-FC-201",
    nameAr: "إكسير الذهب والهيالورونيك للوجه",
    nameEn: "24K Gold & Hyaluronic Face Elixir",
    stepAr: "الخطوة 02 • ترطيب وامتلاء",
    stepEn: "Step 02 • Plump & Hydrate",
    routine: "am",
    skinTypes: ["dry", "combination", "sensitive"],
    benefitAr: "يمنح الوجه امتلاءً حريرياً ولمعة ذهبية متوازنة طوال النهار.",
    benefitEn: "Delivers silky bounce and balanced golden luminosity all day.",
    imageUrl:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80",
    volumeMl: 50,
    originalPriceEgp: 980,
    discountPct: 20,
    finishes: [
      { id: "fc-1a", code: "GLD", labelAr: "لمعة ذهبية ناعمة", labelEn: "Soft Gold Glow", swatchHex: "#CDA434", glowHex: "#FEF08A" },
      { id: "fc-1b", code: "DWY", labelAr: "ندى شفاف", labelEn: "Dewy Clear", swatchHex: "#38BDF8", glowHex: "#E0F2FE" },
    ],
  },
  {
    id: 202,
    sku: "ORV-FC-202",
    nameAr: "سيروم فيتامين سي والنياسيناميد للوجه",
    nameEn: "Vitamin C & Niacinamide Face Serum",
    stepAr: "الخطوة 01 • إشراقة وتوحيد لون",
    stepEn: "Step 01 • Brighten & Tone",
    routine: "am",
    skinTypes: ["combination", "oily", "dry"],
    benefitAr: "يقلل شحوب الوجه ويساعد على توازن مظهر المسام والإشراقة.",
    benefitEn: "Reduces facial dullness while supporting balanced pore appearance.",
    imageUrl:
      "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=900&q=80",
    volumeMl: 30,
    originalPriceEgp: 840,
    discountPct: 25,
    finishes: [
      { id: "fc-2a", code: "AMB", labelAr: "إشراقة عنبرية", labelEn: "Amber Radiance", swatchHex: "#F59E0B", glowHex: "#FEF3C7" },
      { id: "fc-2b", code: "PRL", labelAr: "صفاء لؤلؤي", labelEn: "Pearl Clarity", swatchHex: "#E2E8F0", glowHex: "#FFFFFF" },
    ],
  },
  {
    id: 203,
    sku: "ORV-FC-203",
    nameAr: "كريم الليل بالسيراميد والسكوالين",
    nameEn: "Ceramide & Squalane Night Face Cream",
    stepAr: "الخطوة 03 • ترميم ليلي عميق",
    stepEn: "Step 03 • Overnight Barrier Repair",
    routine: "pm",
    skinTypes: ["dry", "sensitive", "combination"],
    benefitAr: "يهدئ ملامح الوجه بعد الإجهاد ويدعم حاجز البشرة أثناء النوم.",
    benefitEn: "Soothes stressed facial skin and supports barrier recovery overnight.",
    imageUrl:
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=900&q=80",
    volumeMl: 50,
    originalPriceEgp: 1090,
    discountPct: 15,
    finishes: [
      { id: "fc-3a", code: "EMR", labelAr: "تهدئة زمردية", labelEn: "Emerald Calm", swatchHex: "#10B981", glowHex: "#D1FAE5" },
      { id: "fc-3b", code: "MLK", labelAr: "ملمس حليبي", labelEn: "Milky Veil", swatchHex: "#F8FAFC", glowHex: "#F0F9FF" },
    ],
  },
  {
    id: 204,
    sku: "ORV-FC-204",
    nameAr: "جل تنقية وتوازن الوجه بالساليسيليك",
    nameEn: "Salicylic Pore-Refining Face Gel",
    stepAr: "علاج مركز • صفاء ونقاء",
    stepEn: "Targeted • Clarity & Balance",
    routine: "treatment",
    skinTypes: ["oily", "combination"],
    benefitAr: "ينقي مسام الوجه بلطف ويضبط لمعان منطقة الجبهة والأنف.",
    benefitEn: "Refines facial pores gently and controls T-zone shine.",
    imageUrl:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80",
    volumeMl: 35,
    originalPriceEgp: 760,
    discountPct: 15,
    finishes: [
      { id: "fc-4a", code: "MNT", labelAr: "انتعاش نعناعي", labelEn: "Mint Fresh", swatchHex: "#34D399", glowHex: "#ECFDF5" },
      { id: "fc-4b", code: "ICE", labelAr: "صفاء بارد", labelEn: "Cool Clear", swatchHex: "#7DD3FC", glowHex: "#E0F2FE" },
    ],
  },
];

interface OrveliaFaceCenterProps {
  products?: FaceCenterProduct[];
}

export default function OrveliaFaceCenter({
  products = DEFAULT_FACE_CENTER_PRODUCTS,
}: OrveliaFaceCenterProps) {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const [skinType, setSkinType] = useState<FaceSkinType>("all");
  const [routine, setRoutine] = useState<FaceRoutineTime>("all");
  const [search, setSearch] = useState("");

  const [activeFinishMap, setActiveFinishMap] = useState<Record<number, string>>(
    () => {
      const initial: Record<number, string> = {};
      products.forEach((p) => {
        initial[p.id] = p.finishes[0]?.id ?? "";
      });
      return initial;
    }
  );

  const [cart, setCart] = useState<FaceCartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((item) => {
      const matchSkin = skinType === "all" || item.skinTypes.includes(skinType);
      const matchRoutine = routine === "all" || item.routine === routine;
      const matchQuery =
        !q ||
        item.nameAr.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q);
      return matchSkin && matchRoutine && matchQuery;
    });
  }, [products, skinType, routine, search]);

  const getSelectedFinish = (item: FaceCenterProduct): FaceFinishOption => {
    const chosenId = activeFinishMap[item.id];
    return item.finishes.find((f) => f.id === chosenId) ?? item.finishes[0];
  };

  const getDiscountedPrice = (item: FaceCenterProduct): number =>
    Math.round(item.originalPriceEgp * (1 - item.discountPct / 100));

  const addToCart = (product: FaceCenterProduct) => {
    const finish = getSelectedFinish(product);
    const finalUnitPriceEgp = getDiscountedPrice(product);
    const key = `${product.id}__${finish?.id ?? "base"}`;

    setCart((prev) => {
      const existing = prev.find((line) => line.key === key);
      if (existing) {
        return prev.map((line) =>
          line.key === key ? { ...line, qty: line.qty + 1 } : line
        );
      }
      return [...prev, { key, product, finish, finalUnitPriceEgp, qty: 1 }];
    });
    setConfirmedCode(null);
    setCheckoutOpen(false);
    setCartOpen(true);
  };

  const changeQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((line) => (line.key === key ? { ...line, qty: line.qty + delta } : line))
        .filter((line) => line.qty > 0)
    );
  };

  const totalCount = useMemo(
    () => cart.reduce((sum, line) => sum + line.qty, 0),
    [cart]
  );

  const totalPriceEgp = useMemo(
    () => cart.reduce((sum, line) => sum + line.finalUnitPriceEgp * line.qty, 0),
    [cart]
  );

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const code = `ORV-FC-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedCode(code);
    setCart([]);
    setCheckoutOpen(false);
    setCartOpen(false);
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="rounded-3xl border border-emerald-500/20 bg-[#f8fcfb] p-5 text-[#102c2b] shadow-2xl transition-colors duration-500 dark:border-[#CDA434]/30 dark:bg-[#071716] dark:text-white sm:p-7"
    >
      {/* Top Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-gray-200 pb-6 dark:border-white/10 lg:flex-row lg:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-white/80 px-3.5 py-1 text-xs font-black text-emerald-700 backdrop-blur-xl dark:border-[#CDA434]/45 dark:bg-[#CDA434]/10 dark:text-[#CDA434]">
            <Sparkles className="h-3.5 w-3.5" />
            {isArabic ? "ORVELIA FACE CENTER • مركز الوجه" : "ORVELIA FACE CENTER"}
          </span>
          <h2 className="mt-2.5 text-2xl font-black sm:text-3xl">
            {isArabic
              ? "عناية متخصصة بالوجه حسب نوع البشرة ووقت الروتين"
              : "Targeted Face Care by Skin Type & Routine"}
          </h2>
          <p className="mt-1 text-xs text-gray-600 dark:text-slate-300 sm:text-sm">
            {isArabic
              ? "اختاري نوع بشرتك واللمسة النهائية للوجه، وأضيفي منتجاتك مباشرة إلى سلة الطلب."
              : "Filter by skin type and routine, preview the finish glow, and order directly."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-3 text-xs font-black text-white shadow-xl shadow-emerald-500/25 transition hover:opacity-95 dark:from-[#CDA434] dark:to-emerald-400 dark:text-slate-950 dark:shadow-none sm:text-sm"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>{isArabic ? "سلة الوجه" : "Face Bag"}</span>
          <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-black text-white dark:bg-slate-950 dark:text-amber-300">
            {totalCount}
          </span>
        </button>
      </div>

      {confirmedCode && (
        <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-3.5 text-emerald-900 dark:border-emerald-400/50 dark:text-emerald-100">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span className="text-xs font-black sm:text-sm">
              {isArabic
                ? `تم تسجيل طلب مركز الوجه بنجاح • رقم الطلب: ${confirmedCode}`
                : `Face Center order confirmed • Order ID: ${confirmedCode}`}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setConfirmedCode(null)}
            className="rounded-lg border border-emerald-500/40 px-2.5 py-1 text-xs font-bold dark:border-emerald-400/40"
          >
            {isArabic ? "إغلاق" : "Dismiss"}
          </button>
        </div>
      )}

      {/* Filters */}
      <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-gray-200/90 bg-white/80 p-4 backdrop-blur-xl dark:border-white/10 dark:bg-[#041110]/80 lg:grid-cols-3">
        <div>
          <span className="block text-[11px] font-extrabold text-emerald-700 dark:text-[#CDA434]">
            {isArabic ? "نوع بشرة الوجه:" : "Face Skin Type:"}
          </span>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[
              { id: "all" as const, ar: "الكل", en: "All" },
              { id: "dry" as const, ar: "جافة", en: "Dry" },
              { id: "combination" as const, ar: "مختلطة", en: "Combo" },
              { id: "oily" as const, ar: "دهنية", en: "Oily" },
              { id: "sensitive" as const, ar: "حساسة", en: "Sensitive" },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSkinType(s.id)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-extrabold transition ${
                  skinType === s.id
                    ? "border-emerald-500 bg-emerald-500 text-white dark:border-[#CDA434] dark:bg-[#CDA434] dark:text-black"
                    : "border-gray-200 bg-gray-50 text-gray-700 hover:border-emerald-500/40 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-white/25"
                }`}
              >
                {isArabic ? s.ar : s.en}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-[11px] font-extrabold text-teal-700 dark:text-cyan-400">
            {isArabic ? "توقيت الروتين:" : "Routine Time:"}
          </span>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[
              { id: "all" as const, ar: "الكل", en: "All", icon: null },
              { id: "am" as const, ar: "صباحي", en: "AM", icon: Sun },
              { id: "pm" as const, ar: "ليلي", en: "PM", icon: Moon },
              { id: "treatment" as const, ar: "علاج", en: "Care", icon: Droplets },
            ].map((r) => {
              const Icon = r.icon;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRoutine(r.id)}
                  className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition ${
                    routine === r.id
                      ? "border-teal-500 bg-teal-500 text-white dark:border-cyan-400 dark:bg-cyan-400 dark:text-slate-950"
                      : "border-gray-200 bg-gray-50 text-gray-700 hover:border-teal-500/40 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-white/25"
                  }`}
                >
                  {Icon && <Icon className="h-3.5 w-3.5" />}
                  <span>{isArabic ? r.ar : r.en}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="block text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400">
            {isArabic ? "بحث سريع:" : "Quick Search:"}
          </span>
          <div className="relative mt-2">
            <Search className="pointer-events-none absolute top-1/2 start-3 h-3.5 w-3.5 -translate-y-1/2 text-gray-400 dark:text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                isArabic ? "ابحثي باسم المنتج أو الكود..." : "Search name or SKU..."
              }
              className="w-full rounded-xl border border-gray-300 bg-[#f8fcfb] py-1.5 ps-8 pe-3 text-xs font-bold text-gray-900 placeholder:text-gray-400 focus:border-emerald-500 focus:outline-none dark:border-white/15 dark:bg-black/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#CDA434]"
            />
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredProducts.map((product) => {
          const finish = getSelectedFinish(product);
          const finalPrice = getDiscountedPrice(product);

          return (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200/90 bg-white/90 p-4 shadow-sm dark:border-white/10 dark:bg-[#041110]/90 sm:flex-row sm:gap-4"
            >
              <div className="relative h-52 w-full shrink-0 overflow-hidden rounded-xl border border-gray-200 dark:border-white/10 sm:h-auto sm:w-40">
                <img
                  src={product.imageUrl}
                  alt={isArabic ? product.nameAr : product.nameEn}
                  className="h-full w-full object-cover"
                />
                {product.discountPct > 0 && (
                  <span className="absolute top-2 start-2 inline-flex items-center gap-1 rounded-full bg-rose-600 px-2.5 py-0.5 text-[11px] font-black text-white">
                    <Tag className="h-3 w-3" />-{product.discountPct}%
                  </span>
                )}
                {finish && (
                  <span
                    style={{
                      background: `radial-gradient(circle, ${finish.glowHex} 20%, ${finish.swatchHex} 90%)`,
                    }}
                    title={isArabic ? finish.labelAr : finish.labelEn}
                    className="absolute bottom-2 end-2 h-7 w-7 rounded-full border-2 border-white shadow-md"
                  />
                )}
              </div>

              <div className="mt-3.5 flex flex-1 flex-col justify-between sm:mt-0">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-teal-700 dark:text-cyan-400">
                      {isArabic ? product.stepAr : product.stepEn}
                    </span>
                    <span className="font-mono font-bold text-emerald-700 dark:text-[#CDA434]">
                      {product.volumeMl}ml
                    </span>
                  </div>

                  <h3 className="mt-1 text-base font-black text-gray-900 dark:text-white">
                    {isArabic ? product.nameAr : product.nameEn}
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-300">
                    {isArabic ? product.benefitAr : product.benefitEn}
                  </p>

                  {product.finishes.length > 0 && (
                    <div className="mt-3">
                      <span className="text-[11px] font-extrabold text-gray-700 dark:text-[#CDA434]">
                        {isArabic ? "اللمسة على الوجه: " : "Face Finish: "}
                        <strong className="text-emerald-700 dark:text-emerald-300">
                          {isArabic ? finish.labelAr : finish.labelEn}
                        </strong>
                      </span>
                      <div className="mt-1.5 flex flex-wrap gap-2">
                        {product.finishes.map((f) => {
                          const active = f.id === finish?.id;
                          return (
                            <button
                              key={f.id}
                              type="button"
                              onClick={() =>
                                setActiveFinishMap((prev) => ({
                                  ...prev,
                                  [product.id]: f.id,
                                }))
                              }
                              className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-[11px] font-extrabold transition ${
                                active
                                  ? "border-emerald-500 bg-emerald-500/15 text-gray-900 dark:border-[#CDA434] dark:bg-[#CDA434]/20 dark:text-white"
                                  : "border-gray-200 bg-gray-50 text-gray-700 hover:border-emerald-500/40 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-white/25"
                              }`}
                            >
                              <span
                                className="h-3 w-3 rounded-full border border-white/40"
                                style={{ backgroundColor: f.swatchHex }}
                              />
                              <span>{isArabic ? f.labelAr : f.labelEn}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-gray-200 pt-3 dark:border-white/10">
                  <div>
                    {product.discountPct > 0 && (
                      <span className="text-xs text-gray-400 line-through dark:text-slate-400">
                        {product.originalPriceEgp} {isArabic ? "ج.م" : "EGP"}
                      </span>
                    )}
                    <div className="text-base font-black text-emerald-600 dark:text-emerald-400">
                      {finalPrice} {isArabic ? "ج.م" : "EGP"}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-3.5 py-2 text-xs font-black text-white transition hover:opacity-95 dark:from-[#CDA434] dark:to-emerald-400 dark:text-slate-950"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>{isArabic ? "إضافة للسلة" : "Add to Bag"}</span>
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          >
            <motion.div
              initial={{ x: isArabic ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: isArabic ? "-100%" : "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              dir={isArabic ? "rtl" : "ltr"}
              className="flex h-full w-full max-w-md flex-col justify-between border-s border-emerald-500/25 bg-[#f8fcfb] p-6 text-[#102c2b] shadow-2xl dark:border-[#CDA434]/35 dark:bg-[#041110] dark:text-white"
            >
              <div className="flex items-center justify-between border-b border-gray-200 pb-4 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-emerald-600 dark:text-[#CDA434]" />
                  <h3 className="text-base font-black">
                    {isArabic ? `سلة مركز الوجه (${totalCount})` : `Face Bag (${totalCount})`}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="rounded-xl border border-gray-300 p-2 hover:bg-gray-100 dark:border-white/15 dark:hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="my-4 flex-1 space-y-3 overflow-y-auto">
                {cart.length === 0 ? (
                  <p className="py-14 text-center text-xs font-bold text-gray-500 dark:text-slate-400">
                    {isArabic
                      ? "السلة فارغة — اختاري منتج وجه واضغطي «إضافة للسلة»."
                      : "Your face bag is empty."}
                  </p>
                ) : !checkoutOpen ? (
                  cart.map((line) => (
                    <div
                      key={line.key}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-3 dark:border-white/10 dark:bg-[#071716]"
                    >
                      <div>
                        <div className="text-xs font-black">
                          {isArabic ? line.product.nameAr : line.product.nameEn}
                        </div>
                        <div className="text-[11px] font-bold text-emerald-700 dark:text-[#CDA434]">
                          {isArabic ? line.finish?.labelAr : line.finish?.labelEn}
                        </div>
                        <div className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                          {(line.finalUnitPriceEgp * line.qty).toLocaleString()}{" "}
                          {isArabic ? "ج.م" : "EGP"}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => changeQty(line.key, -1)}
                          className="rounded-lg border border-gray-300 p-1.5 dark:border-white/15"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-5 text-center text-xs font-black">
                          {line.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => changeQty(line.key, 1)}
                          className="rounded-lg border border-gray-300 p-1.5 dark:border-white/15"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => changeQty(line.key, -line.qty)}
                          className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-1.5 text-rose-500 dark:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <form
                    id="face-center-checkout-form"
                    onSubmit={handleCheckoutSubmit}
                    className="space-y-3"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 dark:text-[#CDA434]">
                      <UserCheck className="h-4 w-4" />
                      <span>{isArabic ? "بيانات التوصيل:" : "Delivery Details:"}</span>
                    </div>
                    <input
                      required
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={isArabic ? "الاسم بالكامل *" : "Full name *"}
                      className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 focus:border-emerald-500 focus:outline-none dark:border-white/15 dark:bg-black/60 dark:text-white dark:focus:border-[#CDA434]"
                    />
                    <input
                      required
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder={isArabic ? "رقم الموبايل *" : "Phone number *"}
                      className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 focus:border-emerald-500 focus:outline-none dark:border-white/15 dark:bg-black/60 dark:text-white dark:focus:border-[#CDA434]"
                    />
                    <textarea
                      required
                      rows={2}
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder={isArabic ? "العنوان بالتفصيل *" : "Full address *"}
                      className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 focus:border-emerald-500 focus:outline-none dark:border-white/15 dark:bg-black/60 dark:text-white dark:focus:border-[#CDA434]"
                    />
                  </form>
                )}
              </div>

              {cart.length > 0 && (
                <div className="space-y-3 border-t border-gray-200 pt-4 dark:border-white/10">
                  <div className="flex justify-between text-sm font-black">
                    <span>{isArabic ? "الإجمالي:" : "Total:"}</span>
                    <span className="text-emerald-600 dark:text-emerald-400">
                      {totalPriceEgp.toLocaleString()} {isArabic ? "ج.م" : "EGP"}
                    </span>
                  </div>
                  {!checkoutOpen ? (
                    <button
                      type="button"
                      onClick={() => setCheckoutOpen(true)}
                      className="w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 py-3 text-xs font-black text-white transition hover:opacity-95 dark:from-[#CDA434] dark:to-emerald-400 dark:text-slate-950"
                    >
                      {isArabic ? "إتمام طلب الوجه" : "Proceed to Order"}
                    </button>
                  ) : (
                    <button
                      type="submit"
                      form="face-center-checkout-form"
                      className="w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 py-3 text-xs font-black text-white transition hover:opacity-95 dark:from-[#CDA434] dark:to-emerald-400 dark:text-slate-950"
                    >
                      {isArabic ? "تأكيد الطلب" : "Confirm Order"}
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}