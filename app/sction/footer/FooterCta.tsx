/**
 * FooterCta — دعوة الفوتر للتجربة (فوتر سي تي إي)
 * -------------------------------------------------
 * البلوك اللي في أول الفوتر (تحت شريط الشركاء) وهدفه يشجّع الزائر
 * يبدأ التجربة.
 *
 * محتواه من فوق لتحت:
 *   1) شارة صغيرة بنقطة خضراء نابضة: "اكتشفي عالم الجمال والتكنولوجيا".
 *   2) عنوان كبير: "ابدأ رحلتك مع أورفيليا".
 *   3) فقرة وصف.
 *   4) زرار "ابدئي التجربة الآن" بيودّي لصفحة /demo.
 *
 * الخلفية: تدرّج داكن + توهج سماوي ضبابي من فوق.
 *
 * التأثيرات:
 *   - عند الهوف على الزرار: خط تحت الكلمة + حدود وخلفية وكتابة خضراء.
 *   - الأكتف مقفول (trackActive={false}).
 *
 * الـ Props:
 *   language : "ar" أو "en"
 */

import NavLink from "@/app/sction/navbar/NavLink";
import { getFooterPath } from "../footer/utils";
import type { Language } from "./types";

type Props = {
  language: Language;
};

export default function FooterCta({ language }: Props) {
  const isArabic = language === "ar";

  return (
    <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#071626] to-[#020609] px-5 py-16 text-center">
      {/* التوهج السماوي الضبابي (زخرفة) */}
      <div className="absolute left-1/2 top-0 h-48 w-96 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[100px]" />

      <div className="relative mx-auto max-w-3xl">
        {/* الشارة الصغيرة بالنقطة النابضة */}
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/5 px-4 py-2 text-xs text-green-400">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
          {isArabic
            ? "اكتشفي عالم الجمال والتكنولوجيا"
            : "Discover Beauty & Technology"}
        </div>

        {/* العنوان */}
        <h2 className="mb-4 text-2xl font-extrabold md:text-4xl">
          {isArabic
            ? "ابدأ رحلتك مع أورفيليا"
            : "Start Your Journey with Orvelia"}
        </h2>

        {/* الوصف */}
        <p className="mx-auto mb-8 max-w-2xl text-sm leading-8 text-gray-400">
          {isArabic
            ? "اكتشفي تجربة رقمية مختلفة تجمع بين عالم الجمال والذكاء الاصطناعي والواقع المعزز، واستمتعي بتجربة منتجاتك المفضلة بطريقة مبتكرة."
            : "Discover a unique digital experience combining beauty, artificial intelligence and augmented reality."}
        </p>

        {/* زرار بدء التجربة */}
        <NavLink
          href={getFooterPath(language, "/demo")}
          trackActive={false}
          className="inline-flex items-center gap-3 rounded-xl border border-cyan-400/40 bg-gradient-to-r from-green-500/20 to-cyan-500/20 px-8 py-4 font-bold text-cyan-300 shadow-[0_0_25px_rgba(0,220,200,0.12)] transition duration-300 hover:border-green-400 hover:bg-green-400/10 hover:text-green-300"
        >
          {isArabic ? "ابدئي التجربة الآن" : "Start Your Experience"}
          <span aria-hidden="true">↗</span>
        </NavLink>
      </div>
    </div>
  );
}