"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  X,
  CreditCard,
  CheckCircle2,
  FlaskConical,
} from "lucide-react";
import { useLanguage } from "@/app/context/LanguageContext";
import OrveliaSkinCreamsStudio from "./OrveliaSkinCreamsStudio";

export type SkinTypeKey = "oily" | "dry" | "combination" | "sensitive";
export type SkinGoalKey = "all" | "hydration" | "brightening" | "barrier";

export interface SkinCareProduct {
  id: string;
  code: string;
  goal: Exclude<SkinGoalKey, "all">;
  nameAr: string;
  nameEn: string;
  keyActiveAr: string;
  keyActiveEn: string;
  descAr: string;
  descEn: string;
  serumHex: string;
  glowHex: string;
  volumeMl: number;
  priceEgp: number;
  bestFor: SkinTypeKey[];
}

interface SkinCartItem {
  product: SkinCareProduct;
  qty: number;
}

const SKIN_PRODUCTS: SkinCareProduct[] = [
  {
    id: "sk-01",
    code: "SKN-01",
    goal: "hydration",
    nameAr: "سيروم الهيالورونيك والندى العميق",
    nameEn: "Deep Dew Hyaluronic Serum",
    keyActiveAr: "هيالورونيك أسيد 2% + B5",
    keyActiveEn: "2% Hyaluronic Acid + Vitamin B5",
    descAr: "ترطيب متعدد الطبقات يملأ الخطوط الجافة ويمنح البشرة امتلاءً حريرياً.",
    descEn: "Multi-layer hydration that plumps dry skin for a dewy finish.",
    serumHex: "#38BDF8",
    glowHex: "#E0F2FE",
    volumeMl: 30,
    priceEgp: 690,
    bestFor: ["dry", "combination", "sensitive"],
  },
  {
    id: "sk-02",
    code: "SKN-02",
    goal: "brightening",
    nameAr: "إكسير فيتامين سي والذهب المضيء",
    nameEn: "24K Gold & Vitamin C Radiance Elixir",
    keyActiveAr: "فيتامين C نقي + نياسيناميد 5%",
    keyActiveEn: "Pure Vitamin C + 5% Niacinamide",
    descAr: "يوحد لون البشرة ويقلل البهتان ليمنحكِ إشراقة صافية ولمعة صحية.",
    descEn: "Evens skin tone, targets dullness, and boosts luminous clarity.",
    serumHex: "#CDA434",
    glowHex: "#FEF08A",
    volumeMl: 30,
    priceEgp: 780,
    bestFor: ["oily", "combination", "dry"],
  },
  {
    id: "sk-03",
    code: "SKN-03",
    goal: "barrier",
    nameAr: "كريم السيراميد وحماية الحاجز الجلدي",
    nameEn: "Ceramide Barrier Repair Cream",
    keyActiveAr: "سيراميدات ثلاثية + سنتيلا",
    keyActiveEn: "Triple Ceramides + Centella Asiatica",
    descAr: "يهدئ البشرة الحساسة ويقوي حاجز الحماية الطبيعي بتركيبة غنية ومريحة.",
    descEn: "Calms sensitive skin and reinforces the moisture barrier.",
    serumHex: "#10B981",
    glowHex: "#A7F3D0",
    volumeMl: 50,
    priceEgp: 840,
    bestFor: ["sensitive", "dry", "combination"],
  },
  {
    id: "sk-04",
    code: "SKN-04",
    goal: "brightening",
    nameAr: "جل النياسيناميد لتنقية المسام",
    nameEn: "Pore-Refining Niacinamide Gel-Serum",
    keyActiveAr: "نياسيناميد 10% + زنك",
    keyActiveEn: "10% Niacinamide + Zinc PCA",
    descAr: "يوازن إفراز الدهون بلطف ويصفي مظهر المسام دون جفاف.",
    descEn: "Balances excess sebum and refines pores without stripping.",
    serumHex: "#14B8A6",
    glowHex: "#CCFBF1",
    volumeMl: 30,
    priceEgp: 660,
    bestFor: ["oily", "combination"],
  },
  {
    id: "sk-05",
    code: "SKN-05",
    goal: "hydration",
    nameAr: "ماسك الليل الكريستالي بالسكوالين",
    nameEn: "Squalane Crystal Overnight Mask",
    keyActiveAr: "سكوالين نباتي + زبدة الشيا",
    keyActiveEn: "Plant Squalane + Shea Butter",
    descAr: "يغذي البشرة أثناء النوم لتستيقظي ببشرة ناعمة ومشرقة.",
    descEn: "Nourishes overnight so you wake up to soft, supple skin.",
    serumHex: "#A855F7",
    glowHex: "#F3E8FF",
    volumeMl: 60,
    priceEgp: 890,
    bestFor: ["dry", "sensitive", "oily"],
  },
  {
    id: "sk-06",
    code: "SKN-06",
    goal: "barrier",
    nameAr: "غسول الإنزيمات والورد المخملي",
    nameEn: "Velvet Rose Enzyme Gentle Cleanser",
    keyActiveAr: "مستخلص الورد + أحماض لطيفة",
    keyActiveEn: "Damask Rose + Gentle Amino Acids",
    descAr: "ينظف الشوائب والمكياج بعمق مع الحفاظ على ترطيب البشرة الطبيعي.",
    descEn: "Lifts impurities while preserving natural skin moisture.",
    serumHex: "#F43F5E",
    glowHex: "#FFE4E6",
    volumeMl: 150,
    priceEgp: 540,
    bestFor: ["oily", "dry", "combination", "sensitive"],
  },
];

const SKIN_TYPES: { id: SkinTypeKey; ar: string; en: string }[] = [
  { id: "combination", ar: "مختلطة", en: "Combination" },
  { id: "oily", ar: "دهنية", en: "Oily" },
  { id: "dry", ar: "جافة", en: "Dry" },
  { id: "sensitive", ar: "حساسة", en: "Sensitive" },
];

export default function OrveliaSkinCareCenter() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const [skinType, setSkinType] = useState<SkinTypeKey>("combination");
  const [goalFilter, setGoalFilter] = useState<SkinGoalKey>("all");
  const [cart, setCart] = useState<SkinCartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutMode, setCheckoutMode] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  const visibleProducts = useMemo(() => {
    if (goalFilter === "all") return SKIN_PRODUCTS;
    return SKIN_PRODUCTS.filter((p) => p.goal === goalFilter);
  }, [goalFilter]);

  const addToCart = (product: SkinCareProduct) => {
    setCart((prev) => {
      const found = prev.find((c) => c.product.id === product.id);
      if (found) {
        return prev.map((c) =>
          c.product.id === product.id ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [...prev, { product, qty: 1 }];
    });
    setOrderNumber(null);
    setCartOpen(true);
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.product.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const totalPriceEgp = useMemo(
    () =>
      cart.reduce((sum, item) => sum + item.product.priceEgp * item.qty, 0),
    [cart]
  );

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setOrderNumber(`SKN-${Math.floor(100000 + Math.random() * 900000)}`);
    setCart([]);
    setCheckoutMode(false);
  };

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen bg-[#f8fcfb] text-[#102c2b] transition-colors duration-500 dark:bg-[#071716] dark:text-white"
    >
      {/* Hero Banner */}
      <header className="relative overflow-hidden border-b border-gray-200 px-4 py-12 dark:border-white/10 sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 inset-x-1/4 h-72 rounded-full bg-emerald-300/25 blur-3xl dark:bg-emerald-500/15"
        />

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-white/80 px-4 py-1 text-xs font-black text-emerald-700 backdrop-blur-xl dark:border-[#CDA434]/45 dark:bg-[#CDA434]/10 dark:text-[#CDA434]">
              <FlaskConical className="h-3.5 w-3.5" />
              {isArabic
                ? "مركز أورفيليا للعناية بالبشرة — ORVELIA SKIN LAB"
                : "ORVELIA SKIN CARE CENTER & FORMULATIONS"}
            </span>

            <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
              {isArabic
                ? "إشراقة بشرة نقية بتركيبات متوازنة"
                : "Luminous Skin Care Crafted for Balance"}
            </h1>

            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-gray-600 dark:text-slate-300 sm:text-sm">
              {isArabic
                ? "حددي نوع بشرتك وهدفك الأساسي لترشيح السيرومات والكريمات المناسبة، مع إضافة فورية للسلة وإتمام الطلب بسهولة."
                : "Select your skin type and care goal to explore targeted serums, creams, and cleasers with instant cart checkout."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-3 text-xs font-black text-white shadow-xl shadow-emerald-500/25 transition hover:opacity-95 dark:from-[#CDA434] dark:to-emerald-400 dark:text-slate-950 dark:shadow-none sm:text-sm"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{isArabic ? "سلة العناية" : "Skin Bag"}</span>
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-black text-white dark:bg-slate-950 dark:text-amber-300">
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Order Success Message */}
        {orderNumber && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/15 p-4 text-emerald-900 dark:border-emerald-400/50 dark:text-emerald-200">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <div>
                <p className="text-sm font-black">
                  {isArabic
                    ? `تم تأكيد طلب العناية بالبشرة! رقم الطلب: ${orderNumber}`
                    : `Skin Care Order Confirmed! Ref: ${orderNumber}`}
                </p>
                <p className="text-xs opacity-85">
                  {isArabic
                    ? "تم تسجيل طلبك وجارٍ تجهيز منتجات العناية للتوصيل."
                    : "Your skin care order is being prepared for dispatch."}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOrderNumber(null)}
              className="rounded-xl border border-emerald-500/40 px-3 py-1.5 text-xs font-extrabold dark:border-emerald-400/40"
            >
              {isArabic ? "إغلاق" : "Dismiss"}
            </button>
          </div>
        )}

        {/* Skin Type Selector + Care Goal Tabs */}
        <div className="flex flex-col justify-between gap-5 rounded-3xl border border-gray-200/90 bg-white/85 p-6 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-[#041110]/95 lg:flex-row lg:items-center">
          <div>
            <span className="text-xs font-extrabold text-emerald-700 dark:text-[#CDA434]">
              {isArabic ? "نوع بشرتك:" : "Your Skin Type:"}
            </span>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {SKIN_TYPES.map((st) => {
                const active = skinType === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSkinType(st.id)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-extrabold transition ${
                      active
                        ? "border-emerald-500 bg-emerald-500 text-white dark:border-[#CDA434] dark:bg-[#CDA434] dark:text-black"
                        : "border-gray-200 bg-gray-50 text-gray-700 hover:border-emerald-500/40 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-white/25"
                    }`}
                  >
                    {isArabic ? st.ar : st.en}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="text-xs font-extrabold text-teal-700 dark:text-cyan-400">
              {isArabic ? "هدف العناية:" : "Care Focus:"}
            </span>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {[
                { key: "all" as const, ar: "الكل", en: "All" },
                { key: "hydration" as const, ar: "ترطيب عميق", en: "Hydration" },
                { key: "brightening" as const, ar: "إشراقة وتوحيد", en: "Radiance" },
                { key: "barrier" as const, ar: "حماية وتهدئة", en: "Barrier Care" },
              ].map((tab) => {
                const active = goalFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setGoalFilter(tab.key)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-extrabold transition ${
                      active
                        ? "border-teal-500 bg-teal-500 text-white dark:border-emerald-400 dark:bg-emerald-400 dark:text-slate-950"
                        : "border-gray-200 bg-gray-50 text-gray-700 hover:border-teal-500/40 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-white/25"
                    }`}
                  >
                    {isArabic ? tab.ar : tab.en}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Skin Care Products Grid */}
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => {
            const fitsSkin = product.bestFor.includes(skinType);
            return (
              <motion.article
                key={product.id}
                whileHover={{ y: -4 }}
                className="flex flex-col justify-between rounded-3xl border border-gray-200/90 bg-white/90 p-6 text-gray-900 shadow-sm transition dark:border-white/10 dark:bg-[#041110]/95 dark:text-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span
                        className="h-10 w-10 rounded-full border border-black/15 shadow-inner dark:border-white/30"
                        style={{
                          background: `radial-gradient(circle, ${product.glowHex} 18%, ${product.serumHex} 88%)`,
                        }}
                      />
                      <div>
                        <span className="font-mono text-[11px] font-bold text-emerald-700 dark:text-[#CDA434]">
                          {product.code}
                        </span>
                        <span className="block text-[11px] font-bold text-teal-700 dark:text-cyan-400">
                          {product.volumeMl} ml
                        </span>
                      </div>
                    </div>

                    {fitsSkin && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-extrabold text-emerald-800 dark:border-emerald-400/35 dark:text-emerald-300">
                        <Sparkles className="h-3 w-3" />
                        {isArabic ? "مناسب لبشرتك" : "Skin Match"}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-4 text-base font-black sm:text-lg">
                    {isArabic ? product.nameAr : product.nameEn}
                  </h2>

                  <p className="mt-1 text-xs font-bold text-emerald-700 dark:text-[#CDA434]">
                    {isArabic ? product.keyActiveAr : product.keyActiveEn}
                  </p>

                  <p className="mt-2 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
                    {isArabic ? product.descAr : product.descEn}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-4 dark:border-white/10">
                  <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">
                    {product.priceEgp} {isArabic ? "ج.م" : "EGP"}
                  </span>

                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-2.5 text-xs font-black text-white transition hover:opacity-95 dark:from-[#CDA434] dark:to-emerald-400 dark:text-slate-950"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    {isArabic ? "أضيفي للسلة" : "Add to Bag"}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </main>

      {/* Slide-Over Cart & Checkout Drawer */}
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
              className="flex h-full w-full max-w-md flex-col justify-between border-s border-emerald-500/25 bg-[#f8fcfb] p-6 text-[#102c2b] shadow-2xl dark:border-[#CDA434]/30 dark:bg-[#041110] dark:text-white"
            >
              <div className="flex items-center justify-between border-b border-gray-200 pb-4 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-emerald-600 dark:text-[#CDA434]" />
                  <h3 className="text-lg font-black">
                    {isArabic
                      ? `سلة العناية بالبشرة (${totalItems})`
                      : `Skin Bag (${totalItems})`}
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
                  <p className="py-16 text-center text-xs font-bold text-gray-500 dark:text-slate-400">
                    {isArabic
                      ? "السلة فارغة — اختاري منتج عناية واضغطي «أضيفي للسلة»."
                      : "Your bag is empty—select a product and tap Add to Bag."}
                  </p>
                ) : !checkoutMode ? (
                  cart.map(({ product, qty }) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-3.5 dark:border-white/10 dark:bg-[#071716]"
                    >
                      <div>
                        <div className="text-xs font-black">
                          {isArabic ? product.nameAr : product.nameEn}
                        </div>
                        <div className="mt-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                          {product.priceEgp * qty} {isArabic ? "ج.م" : "EGP"}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateQty(product.id, -1)}
                          className="rounded-lg border border-gray-300 p-1.5 dark:border-white/15"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-black">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(product.id, 1)}
                          className="rounded-lg border border-gray-300 p-1.5 dark:border-white/15"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => updateQty(product.id, -qty)}
                          className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-1.5 text-rose-500 dark:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <form
                    id="skin-checkout-form"
                    onSubmit={handleCheckoutSubmit}
                    className="space-y-3"
                  >
                    <div>
                      <label className="block text-xs font-bold">
                        {isArabic ? "الاسم بالكامل" : "Full Name"}
                      </label>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 focus:border-emerald-500 focus:outline-none dark:border-white/15 dark:bg-black/50 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold">
                        {isArabic ? "رقم الموبايل / واتساب" : "Phone / WhatsApp"}
                      </label>
                      <input
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 focus:border-emerald-500 focus:outline-none dark:border-white/15 dark:bg-black/50 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold">
                        {isArabic ? "عنوان التوصيل" : "Delivery Address"}
                      </label>
                      <textarea
                        required
                        rows={2}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 focus:border-emerald-500 focus:outline-none dark:border-white/15 dark:bg-black/50 dark:text-white"
                      />
                    </div>
                  </form>
                )}
              </div>

              {cart.length > 0 && (
                <div className="space-y-3 border-t border-gray-200 pt-4 dark:border-white/10">
                  <div className="flex justify-between text-base font-black">
                    <span>{isArabic ? "الإجمالي:" : "Total:"}</span>
                    <span className="text-emerald-600 dark:text-emerald-400">
                      {totalPriceEgp.toLocaleString()}{" "}
                      {isArabic ? "ج.م" : "EGP"}
                    </span>
                  </div>

                  {!checkoutMode ? (
                    <button
                      type="button"
                      onClick={() => setCheckoutMode(true)}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 py-3 text-xs font-black text-white transition hover:opacity-95 dark:from-[#CDA434] dark:to-emerald-400 dark:text-slate-950 sm:text-sm"
                    >
                      <CreditCard className="h-4 w-4" />
                      {isArabic ? "إتمام الشراء" : "Proceed to Checkout"}
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setCheckoutMode(false)}
                        className="rounded-2xl border border-gray-300 px-4 py-3 text-xs font-bold dark:border-white/15"
                      >
                        {isArabic ? "رجوع" : "Back"}
                      </button>
                      <button
                        type="submit"
                        form="skin-checkout-form"
                        className="flex-1 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 py-3 text-xs font-black text-white transition hover:opacity-95 dark:from-[#CDA434] dark:to-emerald-400 dark:text-slate-950 sm:text-sm"
                      >
                        {isArabic ? "تأكيد الطلب" : "Confirm Order"}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <OrveliaSkinCreamsStudio />
    </div>
  );
}