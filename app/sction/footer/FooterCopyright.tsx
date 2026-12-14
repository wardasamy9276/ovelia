"use client";

/**
 * FooterCopyright — حقوق الفوتر (فوتر كوبي رايت)
 * -------------------------------------------------
 * سطر الحقوق في آخر الفوتر: "© 2026 Orvelia جميع الحقوق محفوظة."
 *
 * ملحوظة عن السنة:
 *   بنجيبها في useEffect بعد التحميل (مش وقت الرندر على السيرفر)،
 *   عشان نتجنب اختلاف بين السيرفر والمتصفح (hydration mismatch).
 *   قبل ما تتحمّل بتبان فاضية لحظة صغيرة.
 *
 * الـ Props:
 *   language : "ar" أو "en"
 */

import { useEffect, useState } from "react";
import type { Language } from "./types";

type Props = {
  language: Language;
};

export default function FooterCopyright({ language }: Props) {
  const isArabic = language === "ar";

  // السنة الحالية (null لحد ما الصفحة تتحمّل)
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-gray-500">
      <span>© {year ?? ""}</span>
      <span className="font-bold text-green-400">Orvelia</span>
      <span>
        {isArabic ? "جميع الحقوق محفوظة." : "All Rights Reserved."}
      </span>
    </div>
  );
}