"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ShoppingBag,
  Sparkles,
  Check,
} from "lucide-react";

export interface AccordionLookRow {
  id: string;
  code: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  detailsAr: string;
  detailsEn: string;
  primaryHex: string;
  secondaryHex: string;
  priceEgp: number;
}

const DEFAULT_ACCORDION_ROWS: AccordionLookRow[] = [
  {
    id: "acc-r1",
    code: "AL-01",
    titleAr: "إشراقة العسل والذهب الصباحي",
    titleEn: "Morning Honey & Gold Glow",
    subtitleAr: "لمسة دافئة ناعمة للنهار",
    subtitleEn: "Soft warm finish for daytime",
    detailsAr:
      "مزيج متوازن بين عسل التوباز الدافئ والذهب الخفيف يمنح العين والوجه إشراقة مريحة طوال اليوم.",
    detailsEn:
      "A balanced blend of warm topaz honey and subtle gold for a fresh, comfortable daytime look.",
    primaryHex: "#CDA434",
    secondaryHex: "#FEF08A",
    priceEgp: 720,
  },
  {
    id: "acc-r2",
    code: "AL-02",
    titleAr: "زمرد أتلانتس والكريستال",
    titleEn: "Atlantis Emerald & Crystal",
    subtitleAr: "تدرج أخضر عميق بلمعة واضحة",
    subtitleEn: "Deep emerald tone with crisp shine",
    detailsAr:
      "درجة زمردية غنية بحلقة محيطية دقيقة تمنح الإطلالة عمقاً لافتاً وتبايناً أنيقاً.",
    detailsEn:
      "Rich emerald shade with a refined limbal ring that adds depth and crisp contrast.",
    primaryHex: "#10B981",
    secondaryHex: "#A7F3D0",
    priceEgp: 790,
  },
  {
    id: "acc-r3",
    code: "AL-03",
    titleAr: "بلاتين السحاب واللؤلؤ",
    titleEn: "Cloud Platinum & Pearl",
    subtitleAr: "رمادي فضي ناعم للسهرات",
    subtitleEn: "Soft silver-grey for evenings",
    detailsAr:
      "إطلالة بلاتينية راقية تجمع بين نعومة اللؤلؤ ولمعان الفضة للسهرات والمناسبات الخاصة.",
    detailsEn:
      "Refined platinum styling combining pearl softness with silver radiance for evening events.",
    primaryHex: "#94A3B8",
    secondaryHex: "#E0F2FE",
    priceEgp: 810,
  },
  {
    id: "acc-r4",
    code: "AL-04",
    titleAr: "روبي المخمل والذهب الملكي",
    titleEn: "Velvet Ruby & Royal Gold",
    subtitleAr: "حضور غني وجريء للمساء",
    subtitleEn: "Rich, bold presence for night",
    detailsAr:
      "تناغم فاخر بين عمق الياقوت ولمعان الذهب الملكي لإطلالة مسائية متكاملة.",
    detailsEn:
      "Luxurious harmony of ruby depth and royal gold sheen for a complete evening statement.",
    primaryHex: "#BE123C",
    secondaryHex: "#FBBF24",
    priceEgp: 860,
  },
];

interface OrveliaAccordionLookbookProps {
  isArabic?: boolean;
  rows?: AccordionLookRow[];
  onAddRowToBag?: (row: AccordionLookRow) => void;
}

export default function OrveliaAccordionLookbook({
  isArabic = true,
  rows = DEFAULT_ACCORDION_ROWS,
  onAddRowToBag,
}: OrveliaAccordionLookbookProps) {
  const [isDark, setIsDark] = useState(true);
  const [openId, setOpenId] = useState<string>(rows[0].id);
  const [addedIds, setAddedIds] = useState<string[]>([]);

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

  const activeRow = useMemo(
    () => rows.find((r) => r.id === openId) ?? rows[0],
    [rows, openId]
  );

  const handleAdd = (row: AccordionLookRow) => {
    setAddedIds((prev) => (prev.includes(row.id) ? prev : [...prev, row.id]));
    onAddRowToBag?.(row);
  };

  const shellClass = isDark
    ? "bg-[#020202] text-white border-[#CDA434]/30"
    : "bg-slate-50 text-slate-900 border-slate-200";
  const panelClass = isDark
    ? "bg-[#000b18]/95 border-white/10 text-white"
    : "bg-white border-slate-200 text-slate-900 shadow-sm";
  const mutedClass = isDark ? "text-slate-400" : "text-slate-600";

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
    >
      <div
        className={`rounded-[2.25rem] border p-6 shadow-2xl transition-colors duration-300 sm:p-8 ${shellClass}`}
      >
        {/* Top Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CDA434]/40 bg-[#CDA434]/10 px-3.5 py-1 text-xs font-extrabold text-[#CDA434]">
              <Sparkles className="h-3.5 w-3.5" />
              {isArabic ? "كتالوج القوائم القابلة للفتح" : "EXPANDABLE LOOK INDEX"}
            </span>
            <h2 className="mt-2 text-2xl font-black sm:text-3xl">
              {isArabic
                ? "استعرضي الدرجات والتفاصيل خطوة بخطوة"
                : "Expand Any Shade Row for Details & Quick Add"}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsDark((d) => !d)}
            className="self-start rounded-2xl border border-[#CDA434]/40 bg-white/5 px-4 py-2.5 text-xs font-extrabold transition hover:bg-white/10 md:self-auto"
          >
            {isDark
              ? isArabic
                ? "☀️ وضع نهاري"
                : "☀️ Light Mode"
              : isArabic
              ? "🌙 دارك مود"
              : "🌙 Dark Mode"}
          </button>
        </div>

        {/* Main Split: Accordion List (8 Cols) + Live Inspector (4 Cols) */}
        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-8">
            {rows.map((row) => {
              const isOpen = row.id === openId;
              const isAdded = addedIds.includes(row.id);

              return (
                <div
                  key={row.id}
                  className={`overflow-hidden rounded-3xl border transition ${panelClass} ${
                    isOpen ? "border-[#CDA434]" : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(row.id)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-start"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className="h-9 w-9 shrink-0 rounded-full border border-white/30"
                        style={{
                          background: `linear-gradient(135deg, ${row.primaryHex}, ${row.secondaryHex})`,
                        }}
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-bold text-cyan-400">
                            {row.code}
                          </span>
                          <h3 className="text-sm font-black sm:text-base">
                            {isArabic ? row.titleAr : row.titleEn}
                          </h3>
                        </div>
                        <p className={`text-xs ${mutedClass}`}>
                          {isArabic ? row.subtitleAr : row.subtitleEn}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-sm font-black text-emerald-400">
                        {row.priceEgp} {isArabic ? "ج.م" : "EGP"}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#CDA434] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden border-t border-white/10"
                      >
                        <div className="flex flex-col justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center">
                          <p className={`text-xs leading-relaxed ${mutedClass}`}>
                            {isArabic ? row.detailsAr : row.detailsEn}
                          </p>

                          <button
                            type="button"
                            onClick={() => handleAdd(row)}
                            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#CDA434] to-emerald-400 px-4 py-2.5 text-xs font-black text-slate-950 transition hover:opacity-95"
                          >
                            {isAdded ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                <span>
                                  {isArabic ? "تمت الإضافة" : "Added"}
                                </span>
                              </>
                            ) : (
                              <>
                                <ShoppingBag className="h-3.5 w-3.5" />
                                <span>
                                  {isArabic ? "أضيفي للسلة" : "Add to Bag"}
                                </span>
                              </>
                            )}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right Live Inspector Card */}
          <div
            className={`flex flex-col justify-between rounded-3xl border p-6 lg:col-span-4 ${panelClass}`}
          >
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#CDA434]">
                {isArabic ? "معاينة الدرجة المفتوحة" : "ACTIVE ROW INSPECTOR"}
              </span>

              <div className="my-6 flex items-center justify-center">
                <div
                  style={{
                    background: `radial-gradient(circle, ${activeRow.secondaryHex} 18%, ${activeRow.primaryHex} 88%)`,
                  }}
                  className="h-28 w-28 rounded-full border-4 border-white/25 shadow-xl"
                />
              </div>

              <h3 className="text-lg font-black">
                {isArabic ? activeRow.titleAr : activeRow.titleEn}
              </h3>
              <p className={`mt-1.5 text-xs leading-relaxed ${mutedClass}`}>
                {isArabic ? activeRow.detailsAr : activeRow.detailsEn}
              </p>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <div className="mb-3 flex items-center justify-between">
                <span className={`text-xs font-bold ${mutedClass}`}>
                  {isArabic ? "السعر:" : "Price:"}
                </span>
                <span className="text-xl font-black text-emerald-400">
                  {activeRow.priceEgp} {isArabic ? "ج.م" : "EGP"}
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleAdd(activeRow)}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#CDA434] to-emerald-400 py-3 text-xs font-black text-slate-950 transition hover:opacity-95"
              >
                <ShoppingBag className="h-4 w-4" />
                {isArabic ? "أضيفي هذه الدرجة للسلة" : "Add Active Shade to Bag"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}