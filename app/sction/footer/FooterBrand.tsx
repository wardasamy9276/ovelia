/**
 * FooterCta — دعوة الفوتر للتجربة (فوتر سي تي إي)
 * -------------------------------------------------
 * البلوك اللي في أول الفوتر (تحت شريط الشركاء) وهدفه يشجّع الزائر
 * يبدأ التجربة.
 *
 * محتواه من فوق لتحت:
 *   1) شارة صغيرة بنقطة خضراء نابضة: "اكتشفي عالم الجمال والتكنولوجيا".
 *   2) عنوان: "ابدأ رحلتك مع أورفيليا".
 *   3) زرار "ابدئي التجربة الآن" بيودّي لصفحة /demo.
 *   (الفقرة الوصفية معطّلة بتعليق، شيل التعليق لو عايزها ترجع.)
 *
 * الخلفية: من غير خلفية (شفّاف)، فبياخد لون خلفية الفوتر، وفيه خط فاصل
 * خفيف تحته بس.
 *
 * الأحجام: خطوط ومسافات مصغّرة (عنوان text-lg/2xl، زرار text-sm).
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
    // من غير خلفية: بس خط فاصل تحت البلوك ومسافات أصغر
    <div className="relative overflow-hidden border-b border-white/10 px-5 py-10 text-center">
      <div className="relative mx-auto max-w-3xl">
        {/* الشارة الصغيرة بالنقطة النابضة */}
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/5 px-3 py-1.5 text-[11px] text-green-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
          {isArabic
            ? "اكتشفي عالم الجمال والتكنولوجيا"
            : "Discover Beauty & Technology"}
        </div>

        {/* العنوان */}
        <h2 className="mb-5 text-lg font-extrabold md:text-2xl">
          {isArabic
            ? "ابدأ رحلتك مع أورفيليا"
            : "Start Your Journey with Orvelia"}
        </h2>

        {/* الوصف (معطّل) */}
        <p className="mx-auto mb-6 max-w-2xl text-xs leading-7 text-gray-400">
          {isArabic
            ? "اكتشفي تجربة رقمية مختلفة تجمع بين عالم الجمال والذكاء الاصطناعي والواقع المعزز، واستمتعي بتجربة منتجاتك المفضلة بطريقة مبتكرة."
            : "Discover a unique digital experience combining beauty, artificial intelligence and augmented reality."}
        </p>

        {/* زرار بدء التجربة */}
        <NavLink
          href={getFooterPath(language, "/demo")}
          trackActive={false}
          className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-gradient-to-r from-green-500/20 to-cyan-500/20 px-6 py-3 text-sm font-bold text-cyan-300 shadow-[0_0_20px_rgba(0,220,200,0.1)] transition duration-300 hover:border-green-400 hover:bg-green-400/10 hover:text-green-300"
        >
          {isArabic ? "ابدئي التجربة الآن" : "Start Your Experience"}
          <span aria-hidden="true">↗</span>
        </NavLink>
      </div>
    </div>
  );
}