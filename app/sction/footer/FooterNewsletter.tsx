/**
 * FooterNewsletter — نشرة الفوتر (فوتر نيوزليتر)
 * -------------------------------------------------
 * الصندوق اللي تحت الأعمدة: "كوني أول من يعرف جديدنا".
 *
 * بيعرض:
 *   - عنوان أخضر + سطر وصف عن المنتجات والتقنيات والعروض الجديدة.
 *   - زرار "اكتشفي آخر الأخبار" بيودّي لصفحة المدونة /blog.
 *
 * التخطيط: على الموبايل العنوان فوق والزرار تحته، وعلى md وما فوق
 * جنب بعض (النص في ناحية والزرار في الناحية التانية).
 *
 * التأثيرات:
 *   - عند الهوف على الزرار: خط تحت الكلمة + خلفية وكتابة خضراء.
 *   - الأكتف مقفول (trackActive={false}).
 *
 * الـ Props:
 *   language : "ar" أو "en"
 */

import NavLink from "@/app/sction/navbar/NavLink";
import { getFooterPath } from "./utils";
import type { Language } from "./types";

type Props = {
  language: Language;
};

export default function FooterNewsletter({ language }: Props) {
  const isArabic = language === "ar";

  return (
    <div className="mt-14 rounded-2xl border border-cyan-400/15 bg-gradient-to-r from-[#071626] to-[#06121d] p-6 md:flex md:items-center md:justify-between md:gap-8">
      {/* النص */}
      <div className="mb-5 md:mb-0">
        <h3 className="mb-2 font-bold text-green-400">
          {isArabic ? "كوني أول من يعرف جديدنا" : "Stay Updated"}
        </h3>

        <p className="text-xs leading-6 text-gray-400">
          {isArabic
            ? "تابعي أحدث منتجات التجميل والتقنيات والعروض الجديدة."
            : "Discover new beauty products, technologies and offers."}
        </p>
      </div>

      {/* زرار المدونة */}
      <NavLink
        href={getFooterPath(language, "/blog")}
        trackActive={false}
        className="inline-flex items-center gap-3 rounded-lg border border-green-400/30 px-6 py-3 text-xs font-bold text-cyan-300 transition hover:bg-green-400/10 hover:text-green-400"
      >
        {isArabic ? "اكتشفي آخر الأخبار" : "Explore Latest News"}
        <span aria-hidden="true">↗</span>
      </NavLink>
    </div>
  );
}