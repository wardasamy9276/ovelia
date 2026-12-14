"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import OrveliaSpotlightGrid from "./OrveliaSpotlightGrid";
import {
  Crown,
  ShoppingBag,
  Wand2,
  CheckCircle2,
  Plus,
  Minus,
  Trash2,
  X,
  CreditCard,
  ShieldCheck,
  Star,
} from "lucide-react";
import { useLanguage } from "@/app/context/LanguageContext";

export interface CouturePieceItem {
  id: string;
  code: string;
  pillarAr: string;
  pillarEn: string;
  nameAr: string;
  nameEn: string;
  finishAr: string;
  finishEn: string;
  primaryHex: string;
  goldHex: string;
  priceEgp: number;
}

export interface LuxuryLookEnsemble {
  id: string;
  code: string;
  editionAr: string;
  editionEn: string;
  titleAr: string;
  titleEn: string;
  storyAr: string;
  storyEn: string;
  heroGradient: string;
  auraHex: string;
  vipDiscountPct: number;
  pieces: CouturePieceItem[];
}

interface LuxuryCartEntry {
  key: string;
  titleAr: string;
  titleEn: string;
  code: string;
  primaryHex: string;
  goldHex: string;
  unitPriceEgp: number;
  qty: number;
  isFullEnsemble?: boolean;
}

const LUXURY_ENSEMBLES: LuxuryLookEnsemble[] = [
  {
    id: "lux-sovereign-gold",
    code: "RYL-01",
    editionAr: "إصدار القصر الملكي",
    editionEn: "Sovereign Palace Edition",
    titleAr: "إطلالة الذهب الملكي والزمرد الإمبراطوري",
    titleEn: "Imperial 24K Gold & Sovereign Emerald",
    storyAr:
      "تناغم استثنائي يجمع بين بريق الذهب عيار 24 والزمرد العميق مع لمسة عسلية دافئة للعيون لإطلالة تخطف الأنظار في أرقى السهرات.",
    storyEn:
      "An opulent harmony of 24K gold radiance, deep emerald gems, and warm honey lenses tailored for high-profile galas.",
    heroGradient: "from-[#CDA434]/30 via-emerald-500/20 to-[#071716]",
    auraHex: "#CDA434",
    vipDiscountPct: 15,
    pieces: [
      {
        id: "p-sg-1",
        code: "GLD-LENS",
        pillarAr: "عدسات ملكية",
        pillarEn: "Royal Lenses",
        nameAr: "عدسات توباز الذهب الملكي",
        nameEn: "Royal Gold Topaz Lenses",
        finishAr: "تدرج ثلاثي بلمعة ذهبية",
        finishEn: "3-Tone Gold Shimmer",
        primaryHex: "#CDA434",
        goldHex: "#FEF08A",
        priceEgp: 890,
      },
      {
        id: "p-sg-2",
        code: "GLD-JEWEL",
        pillarAr: "مجوهرات وتيجان",
        pillarEn: "Haute Jewelry",
        nameAr: "طقم أقراط وقلادة الزمرد والذهب",
        nameEn: "Emerald & 18K Gold Drop Suite",
        finishAr: "ترصيع يدوي فاخر",
        finishEn: "Hand-Set Emerald Cut",
        primaryHex: "#10B981",
        goldHex: "#CDA434",
        priceEgp: 1650,
      },
      {
        id: "p-sg-3",
        code: "GLD-LIP",
        pillarAr: "مكياج كوتور",
        pillarEn: "Couture Makeup",
        nameAr: "أحمر شفاه مخملي بلمعة ذهب",
        nameEn: "Velvet Crimson & Gold Dust Lip",
        finishAr: "ثبات 16 ساعة",
        finishEn: "16H Satin Velvet",
        primaryHex: "#9F1239",
        goldHex: "#FDE68A",
        priceEgp: 540,
      },
      {
        id: "p-sg-4",
        code: "GLD-NAIL",
        pillarAr: "مانيكير فاخر",
        pillarEn: "Couture Nails",
        nameAr: "طلاء جل زمردي بفرينش ذهبي",
        nameEn: "Emerald Gel with 24K French Tip",
        finishAr: "لمعان مرآتي فائق",
        finishEn: "Mirror Gel Gloss",
        primaryHex: "#065F46",
        goldHex: "#FBBF24",
        priceEgp: 480,
      },
    ],
  },
  {
    id: "lux-diamond-bride",
    code: "RYL-02",
    editionAr: "إصدار العروس الماسية",
    editionEn: "Imperial Diamond Bridal",
    titleAr: "إطلالة الألماس اللؤلؤي ونور القمر",
    titleEn: "Moonlight Pearl & Diamond Couture",
    storyAr:
      "إطلالة صُممت خصيصاً للعروس وليالي العمر، تجمع بين صفاء اللؤلؤ الطبيعي، بريق الكريستال البلاتيني، ونعومة الورد المخملي.",
    storyEn:
      "Crafted for brides and unforgettable celebrations, uniting freshwater pearl luster, platinum crystal, and soft velvet rose.",
    heroGradient: "from-cyan-400/25 via-rose-400/20 to-[#071716]",
    auraHex: "#67E8F9",
    vipDiscountPct: 15,
    pieces: [
      {
        id: "p-db-1",
        code: "BR-LENS",
        pillarAr: "عدسات ملكية",
        pillarEn: "Bridal Lenses",
        nameAr: "عدسات كوارتز اللؤلؤ المضيء",
        nameEn: "Luminous Pearl Quartz Lenses",
        finishAr: "صفاء كريستالي ناعم",
        finishEn: "Crystal Soft Clarity",
        primaryHex: "#94A3B8",
        goldHex: "#E0F2FE",
        priceEgp: 860,
      },
      {
        id: "p-db-2",
        code: "BR-TIARA",
        pillarAr: "تيجان ومجوهرات",
        pillarEn: "Bridal Tiara",
        nameAr: "تاج الأميرة الماسي وأقراط اللؤلؤ",
        nameEn: "Diamond Crown Tiara & Pearl Drops",
        finishAr: "بلاتين وفصوص زركون",
        finishEn: "Platinum & Zirconia",
        primaryHex: "#E2E8F0",
        goldHex: "#67E8F9",
        priceEgp: 1890,
      },
      {
        id: "p-db-3",
        code: "BR-GLOW",
        pillarAr: "مكياج كوتور",
        pillarEn: "Bridal Glow",
        nameAr: "باليت إشراقة اللؤلؤ والورد الحريري",
        nameEn: "Silk Rose & Pearl Highlighter Suite",
        finishAr: "إضاءة ناعمة للتصوير",
        finishEn: "Soft-Focus Flash Glow",
        primaryHex: "#F472B6",
        goldHex: "#FFF1F2",
        priceEgp: 620,
      },
      {
        id: "p-db-4",
        code: "BR-NAIL",
        pillarAr: "مانيكير العروس",
        pillarEn: "Bridal Nails",
        nameAr: "طلاء فرينش شامبين ولؤلؤ",
        nameEn: "Champagne Pearl Bridal French",
        finishAr: "نعومة حريرية",
        finishEn: "Satin Pearl Coat",
        primaryHex: "#E7C6A5",
        goldHex: "#FFFFFF",
        priceEgp: 460,
      },
    ],
  },
  {
    id: "lux-red-carpet",
    code: "RYL-03",
    editionAr: "إصدار السجادة الحمراء",
    editionEn: "Red Carpet Sovereign",
    titleAr: "إطلالة الروبي القرمزي وسحر الليل",
    titleEn: "Crimson Ruby & Midnight Velvet",
    storyAr:
      "حضور درامي آسر يجمع بين عمق الياقوت الأحمر وبريق السفير الليلي لإطلالة كوتور لا تُنسى تحت الأضواء.",
    storyEn:
      "A dramatic, commanding presence pairing deep ruby velvet with midnight sapphire brilliance under the spotlight.",
    heroGradient: "from-rose-600/30 via-[#CDA434]/20 to-[#071716]",
    auraHex: "#F43F5E",
    vipDiscountPct: 15,
    pieces: [
      {
        id: "p-rc-1",
        code: "RC-LENS",
        pillarAr: "عدسات ملكية",
        pillarEn: "Gala Lenses",
        nameAr: "عدسات سفير الليل الكريستالي",
        nameEn: "Midnight Sapphire Crystal Lenses",
        finishAr: "عمق لوني ساحر",
        finishEn: "Deep Sapphire Radiance",
        primaryHex: "#0284C7",
        goldHex: "#FBBF24",
        priceEgp: 880,
      },
      {
        id: "p-rc-2",
        code: "RC-JEWEL",
        pillarAr: "مجوهرات فاخرة",
        pillarEn: "Evening Jewelry",
        nameAr: "عقد وأقراط الياقوت الأحمر الملكي",
        nameEn: "Royal Ruby Choker & Drop Earrings",
        finishAr: "ذهب وردي وياقوت",
        finishEn: "Rose Gold & Ruby",
        primaryHex: "#BE123C",
        goldHex: "#FDE68A",
        priceEgp: 1750,
      },
      {
        id: "p-rc-3",
        code: "RC-LIP",
        pillarAr: "مكياج كوتور",
        pillarEn: "Red Carpet Lip",
        nameAr: "روبي كوتور المطفي الفاخر",
        nameEn: "Haute Couture Matte Ruby Lip",
        finishAr: "لون غني مركز",
        finishEn: "High-Pigment Velvet",
        primaryHex: "#9F1239",
        goldHex: "#FDA4AF",
        priceEgp: 560,
      },
      {
        id: "p-rc-4",
        code: "RC-NAIL",
        pillarAr: "مانيكير السهرة",
        pillarEn: "Gala Nails",
        nameAr: "طلاء روبي كريستالي لامع",
        nameEn: "Crystal Ruby Mirror Gel",
        finishAr: "بريق ماسي",
        finishEn: "Diamond Top Coat",
        primaryHex: "#881337",
        goldHex: "#FDE68A",
        priceEgp: 490,
      },
    ],
  },
];

interface OrveliaLuxuryAtelierVaultProps {
  onSyncEnsembleToAR?: (ensemble: LuxuryLookEnsemble) => void;
}

export default function OrveliaLuxuryAtelierVault({
  onSyncEnsembleToAR,
}: OrveliaLuxuryAtelierVaultProps) {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const [activeEnsembleId, setActiveEnsembleId] = useState<string>(
    LUXURY_ENSEMBLES[0].id
  );
  const [cart, setCart] = useState<LuxuryCartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(false);

  const [vipName, setVipName] = useState("");
  const [vipPhone, setVipPhone] = useState("");
  const [vipAddress, setVipAddress] = useState("");
  const [confirmedOrderRef, setConfirmedOrderRef] = useState<string | null>(
    null
  );

  const currentEnsemble = useMemo(
    () =>
      LUXURY_ENSEMBLES.find((e) => e.id === activeEnsembleId) ??
      LUXURY_ENSEMBLES[0],
    [activeEnsembleId]
  );

  const ensembleRawTotal = useMemo(
    () => currentEnsemble.pieces.reduce((sum, p) => sum + p.priceEgp, 0),
    [currentEnsemble]
  );

  const ensembleVipPrice = useMemo(
    () =>
      Math.round(
        ensembleRawTotal * (1 - currentEnsemble.vipDiscountPct / 100)
      ),
    [ensembleRawTotal, currentEnsemble.vipDiscountPct]
  );

  const handleAddSinglePiece = (piece: CouturePieceItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.key === piece.id);
      if (existing) {
        return prev.map((c) =>
          c.key === piece.id ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [
        ...prev,
        {
          key: piece.id,
          titleAr: piece.nameAr,
          titleEn: piece.nameEn,
          code: piece.code,
          primaryHex: piece.primaryHex,
          goldHex: piece.goldHex,
          unitPriceEgp: piece.priceEgp,
          qty: 1,
        },
      ];
    });
    setConfirmedOrderRef(null);
    setCartOpen(true);
  };

  const handleAddFullEnsemble = () => {
    const key = `ensemble__${currentEnsemble.id}`;
    setCart((prev) => {
      const existing = prev.find((c) => c.key === key);
      if (existing) {
        return prev.map((c) => (c.key === key ? { ...c, qty: c.qty + 1 } : c));
      }
      return [
        ...prev,
        {
          key,
          titleAr: `${currentEnsemble.titleAr} (طقم VIP كامل)`,
          titleEn: `${currentEnsemble.titleEn} (Full VIP Suite)`,
          code: currentEnsemble.code,
          primaryHex: currentEnsemble.auraHex,
          goldHex: "#CDA434",
          unitPriceEgp: ensembleVipPrice,
          qty: 1,
          isFullEnsemble: true,
        },
      ];
    });
    setConfirmedOrderRef(null);
    setCartOpen(true);
  };

  const updateCartQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.key === key ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const cartTotalEgp = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPriceEgp * item.qty, 0),
    [cart]
  );

  const handleCompleteVipOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setConfirmedOrderRef(`VIP-${Math.floor(100000 + Math.random() * 900000)}`);
    setCart([]);
    setCheckoutStep(false);
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-[2.5rem] border border-emerald-500/20 bg-[#f8fcfb] p-6 text-[#102c2b] shadow-2xl transition-colors duration-500 dark:border-[#CDA434]/35 dark:bg-[#071716] dark:text-white sm:p-10">
        {/* Ambient Royal Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 inset-x-1/4 h-72 rounded-full opacity-25 blur-3xl transition-colors duration-500"
          style={{
            background: `radial-gradient(circle, ${currentEnsemble.auraHex}, #10b981, transparent)`,
          }}
        />

        {/* Top Luxury Atelier Header */}
        <div className="relative z-10 flex flex-col justify-between gap-5 border-b border-gray-200 pb-7 dark:border-white/10 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-white/80 px-4 py-1.5 text-xs font-black tracking-wide text-emerald-700 backdrop-blur-xl dark:border-[#CDA434]/50 dark:bg-[#CDA434]/10 dark:text-[#CDA434]">
              <Crown className="h-4 w-4" />
              <span>
                {isArabic
                  ? "مركز أورفيليا للإطلالات الفاخرة والكوتور"
                  : "ORVELIA HAUTE COUTURE & LUXURY LOOKS CENTER"}
              </span>
            </div>

            <h2 className="mt-2.5 text-2xl font-black tracking-tight sm:text-4xl">
              {isArabic
                ? "قصر الإطلالات الملكية المتكاملة"
                : "The Sovereign Luxury Looks Atelier"}
            </h2>
            <p className="mt-1 max-w-2xl text-xs text-gray-600 dark:text-slate-400 sm:text-sm">
              {isArabic
                ? "اختاري إطلالة ملكية متكاملة بخصم VIP 15% أو انتقي كل قطعة فاخرة على حدة وأضيفيها لحقيبتك."
                : "Acquire a complete royal ensemble with 15% VIP savings or curate individual couture pieces."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-3 text-xs font-black text-white shadow-xl shadow-emerald-500/25 transition hover:opacity-95 dark:from-[#CDA434] dark:to-emerald-400 dark:text-slate-950 dark:shadow-none sm:text-sm"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{isArabic ? "حقيبة VIP" : "VIP Bag"}</span>
              <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-black text-white dark:bg-slate-950 dark:text-[#CDA434]">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Order Confirmation Alert */}
        {confirmedOrderRef && (
          <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/15 p-4 text-emerald-900 dark:border-emerald-400/50 dark:text-emerald-200">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <div>
                <p className="text-sm font-black">
                  {isArabic
                    ? `تم تأكيد طلبك الملكي بنجاح! رقم الحجز: ${confirmedOrderRef}`
                    : `Royal Couture Order Confirmed! Ref: ${confirmedOrderRef}`}
                </p>
                <p className="text-xs opacity-85">
                  {isArabic
                    ? "سيتم تغليف إطلالتك في علبة أورفيليا الفاخرة وتوصيلها إليكِ."
                    : "Your pieces will be packaged in Orvelia's signature luxury box."}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setConfirmedOrderRef(null)}
              className="rounded-xl border border-emerald-500/40 px-3 py-1.5 text-xs font-extrabold dark:border-emerald-400/40"
            >
              {isArabic ? "إغلاق" : "Dismiss"}
            </button>
          </div>
        )}

        {/* Royal Ensemble Selector Tabs */}
        <div className="relative z-10 mt-7 grid grid-cols-1 gap-3 md:grid-cols-3">
          {LUXURY_ENSEMBLES.map((ens) => {
            const active = ens.id === currentEnsemble.id;
            return (
              <button
                key={ens.id}
                type="button"
                onClick={() => setActiveEnsembleId(ens.id)}
                className={`flex flex-col justify-between rounded-3xl border p-5 text-start transition ${
                  active
                    ? "border-emerald-500 bg-white shadow-lg shadow-emerald-500/15 dark:border-[#CDA434] dark:bg-gradient-to-br dark:from-[#CDA434]/20 dark:to-emerald-500/10 dark:shadow-[0_0_30px_rgba(205,164,52,0.2)]"
                    : "border-gray-200/90 bg-white/80 hover:border-emerald-500/40 dark:border-white/10 dark:bg-[#041110]/95 dark:hover:border-[#CDA434]/45"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-extrabold text-emerald-700 dark:text-[#CDA434]">
                    {ens.code}
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-800 dark:text-emerald-300">
                    {isArabic
                      ? `وفر ${ens.vipDiscountPct}%`
                      : `Save ${ens.vipDiscountPct}%`}
                  </span>
                </div>

                <div className="mt-3">
                  <span className="block text-[11px] font-bold text-teal-700 dark:text-cyan-400">
                    {isArabic ? ens.editionAr : ens.editionEn}
                  </span>
                  <h3 className="mt-0.5 text-base font-black">
                    {isArabic ? ens.titleAr : ens.titleEn}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Luxury Ensemble Spotlight Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentEnsemble.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28 }}
            className="relative z-10 mt-7 overflow-hidden rounded-[2rem] border border-gray-200/90 bg-white/90 p-6 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-[#041110]/95 sm:p-8"
          >
            {/* Top Gradient Accent */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-gradient-to-r opacity-30 ${currentEnsemble.heroGradient}`}
            />

            <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-black text-emerald-800 dark:border-[#CDA434]/50 dark:bg-[#CDA434]/15 dark:text-[#CDA434]">
                    <Star className="h-3.5 w-3.5 fill-emerald-600 text-emerald-600 dark:fill-[#CDA434] dark:text-[#CDA434]" />
                    {isArabic
                      ? currentEnsemble.editionAr
                      : currentEnsemble.editionEn}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    <ShieldCheck className="h-4 w-4" />
                    {isArabic
                      ? "تغليف ملكي مجاني + شحن VIP"
                      : "Complimentary Royal Gift Box + VIP Delivery"}
                  </span>
                </div>

                <h3 className="mt-3 text-2xl font-black sm:text-3xl">
                  {isArabic
                    ? currentEnsemble.titleAr
                    : currentEnsemble.titleEn}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-gray-600 dark:text-slate-400 sm:text-sm">
                  {isArabic
                    ? currentEnsemble.storyAr
                    : currentEnsemble.storyEn}
                </p>
              </div>

              {/* Full Ensemble VIP Bundle Checkout Box */}
              <div className="shrink-0 rounded-3xl border border-gray-200 bg-[#f8fcfb] p-5 dark:border-[#CDA434]/40 dark:bg-[#071716]/90 sm:min-w-[300px]">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold text-gray-500 dark:text-slate-400">
                    {isArabic ? "سعر القطع منفردة:" : "Individual Total:"}
                  </span>
                  <span className="text-xs font-bold text-gray-400 line-through dark:text-slate-500">
                    {ensembleRawTotal.toLocaleString()}{" "}
                    {isArabic ? "ج.م" : "EGP"}
                  </span>
                </div>

                <div className="mt-1 flex items-baseline justify-between">
                  <span className="text-xs font-extrabold text-emerald-700 dark:text-[#CDA434]">
                    {isArabic
                      ? `سعر الإطلالة الكاملة (-${currentEnsemble.vipDiscountPct}%):`
                      : `Full Suite VIP (-${currentEnsemble.vipDiscountPct}%):`}
                  </span>
                  <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                    {ensembleVipPrice.toLocaleString()}{" "}
                    {isArabic ? "ج.م" : "EGP"}
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <button
                    type="button"
                    onClick={handleAddFullEnsemble}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 py-3 text-xs font-black text-white shadow-lg transition hover:opacity-95 dark:from-[#CDA434] dark:to-emerald-400 dark:text-slate-950 sm:text-sm"
                  >
                    <Crown className="h-4 w-4" />
                    {isArabic
                      ? "أضيفي الإطلالة الكاملة للسلة"
                      : "Add Full Royal Suite to Bag"}
                  </button>

                  {onSyncEnsembleToAR && (
                    <button
                      type="button"
                      onClick={() => onSyncEnsembleToAR(currentEnsemble)}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 py-2.5 text-xs font-extrabold text-emerald-800 transition hover:bg-emerald-500/20 dark:border-[#CDA434]/45 dark:text-[#CDA434]"
                    >
                      <Wand2 className="h-3.5 w-3.5" />
                      {isArabic
                        ? "تجربة الإطلالة بالكاميرا"
                        : "Try Suite on Live AR"}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* 4 Couture Pieces Breakdown Grid */}
            <div className="relative z-10 mt-8 border-t border-gray-200 pt-6 dark:border-white/10">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-[#CDA434]">
                {isArabic
                  ? "مكونات الإطلالة الفاخرة (يمكنكِ إضافة أي قطعة منفردة):"
                  : "Couture Suite Pieces (Available Individually):"}
              </h4>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {currentEnsemble.pieces.map((piece) => (
                  <div
                    key={piece.id}
                    className="flex flex-col justify-between rounded-3xl border border-gray-200 bg-[#f8fcfb] p-4 transition hover:border-emerald-500/50 dark:border-white/10 dark:bg-[#071716]/80 dark:hover:border-[#CDA434]/60"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="h-8 w-8 rounded-full border border-black/15 shadow-inner dark:border-white/30"
                          style={{
                            background: `linear-gradient(135deg, ${piece.primaryHex}, ${piece.goldHex})`,
                          }}
                        />
                        <span className="rounded-lg bg-emerald-500/10 px-2.5 py-1 text-[10px] font-extrabold text-teal-800 dark:bg-white/5 dark:text-cyan-400">
                          {isArabic ? piece.pillarAr : piece.pillarEn}
                        </span>
                      </div>

                      <h5 className="mt-3 text-sm font-black">
                        {isArabic ? piece.nameAr : piece.nameEn}
                      </h5>
                      <p className="mt-1 text-[11px] text-gray-600 dark:text-slate-400">
                        {isArabic ? piece.finishAr : piece.finishEn}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-3 dark:border-white/10">
                      <span className="text-sm font-black text-emerald-600 dark:text-emerald-400">
                        {piece.priceEgp} {isArabic ? "ج.م" : "EGP"}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleAddSinglePiece(piece)}
                        className="inline-flex items-center gap-1 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-extrabold text-emerald-800 transition hover:bg-emerald-500 hover:text-white dark:border-[#CDA434]/45 dark:bg-[#CDA434]/15 dark:text-[#CDA434] dark:hover:bg-[#CDA434] dark:hover:text-slate-950"
                      >
                        <Plus className="h-3 w-3" />
                        {isArabic ? "أضيفي" : "Add"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Spotlight Grid */}
        <div className="relative z-10 mt-8">
          <OrveliaSpotlightGrid />
        </div>
      </div>

      {/* VIP Slide-Over Cart & Checkout Drawer */}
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
                  <Crown className="h-5 w-5 text-emerald-600 dark:text-[#CDA434]" />
                  <h3 className="text-lg font-black">
                    {isArabic
                      ? `حقيبة الإطلالات الفاخرة (${cartCount})`
                      : `Luxury Atelier Bag (${cartCount})`}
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
                      ? "حقيبتك فارغة — أضيفي إطلالة ملكية كاملة أو قطعة فاخرة."
                      : "Your luxury bag is empty—add a royal suite or couture piece."}
                  </p>
                ) : !checkoutStep ? (
                  cart.map((entry) => (
                    <div
                      key={entry.key}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-3.5 dark:border-white/10 dark:bg-[#071716]"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          style={{
                            background: `linear-gradient(135deg, ${entry.primaryHex}, ${entry.goldHex})`,
                          }}
                          className="h-10 w-10 shrink-0 rounded-full border border-black/15 dark:border-white/30"
                        />
                        <div>
                          <div className="text-xs font-black">
                            {isArabic ? entry.titleAr : entry.titleEn}
                          </div>
                          <div className="mt-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                            {(entry.unitPriceEgp * entry.qty).toLocaleString()}{" "}
                            {isArabic ? "ج.م" : "EGP"}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateCartQty(entry.key, -1)}
                          className="rounded-lg border border-gray-300 p-1.5 dark:border-white/15"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-black">
                          {entry.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(entry.key, 1)}
                          className="rounded-lg border border-gray-300 p-1.5 dark:border-white/15"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => updateCartQty(entry.key, -entry.qty)}
                          className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-1.5 text-rose-500 dark:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <form
                    id="vip-atelier-checkout"
                    onSubmit={handleCompleteVipOrder}
                    className="space-y-3"
                  >
                    <p className="text-xs font-extrabold text-emerald-700 dark:text-[#CDA434]">
                      {isArabic
                        ? "بيانات التوصيل الملكي السريع:"
                        : "VIP Express Concierge Delivery:"}
                    </p>
                    <div>
                      <label className="block text-xs font-bold">
                        {isArabic ? "الاسم بالكامل" : "Full Name"}
                      </label>
                      <input
                        required
                        type="text"
                        value={vipName}
                        onChange={(e) => setVipName(e.target.value)}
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
                        value={vipPhone}
                        onChange={(e) => setVipPhone(e.target.value)}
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
                        value={vipAddress}
                        onChange={(e) => setVipAddress(e.target.value)}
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
                      {cartTotalEgp.toLocaleString()}{" "}
                      {isArabic ? "ج.م" : "EGP"}
                    </span>
                  </div>

                  {!checkoutStep ? (
                    <button
                      type="button"
                      onClick={() => setCheckoutStep(true)}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 py-3 text-xs font-black text-white transition hover:opacity-95 dark:from-[#CDA434] dark:to-emerald-400 dark:text-slate-950 sm:text-sm"
                    >
                      <CreditCard className="h-4 w-4" />
                      {isArabic ? "إتمام الحجز الملكي" : "Proceed to VIP Checkout"}
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setCheckoutStep(false)}
                        className="rounded-2xl border border-gray-300 px-4 py-3 text-xs font-bold dark:border-white/15"
                      >
                        {isArabic ? "رجوع" : "Back"}
                      </button>
                      <button
                        type="submit"
                        form="vip-atelier-checkout"
                        className="flex-1 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 py-3 text-xs font-black text-white transition hover:opacity-95 dark:from-[#CDA434] dark:to-emerald-400 dark:text-slate-950 sm:text-sm"
                      >
                        {isArabic ? "تأكيد الطلب الملكي" : "Confirm VIP Order"}
                      </button>
                    </div>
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