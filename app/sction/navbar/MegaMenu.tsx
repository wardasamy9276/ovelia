/**
 * MegaMenu — القائمة الكبيرة (ميجا مينيو)
 * -------------------------------------------------
 * الصندوق اللي بيفتح تحت اسم القسم لما تقف عليه أو تدوس عليه في
 * DesktopMenus (مثلاً "منتجات التجميل" بيفتح كل منتجاته).
 *
 * شكله من فوق لتحت:
 *   1) الهيدر: اسم القسم بالأخضر + لينك "عرض الكل" لصفحة القسم.
 *   2) الشبكة: كل عناصر القسم في 2 عمود (3 على الشاشات الأكبر)
 *      مع سكرول لو كتير. كل عنصر بيودّي لـ /القسم/رقم-العنصر.
 *   3) الفوتر: جملة بتقول كام منتج/خدمة في القسم.
 *
 * التموضع:
 *   - absolute تحت زرار القسم (top-full).
 *   - في العربي بتتفتح من اليمين (right-0)، وفي الإنجليزي من الشمال (left-0).
 *
 * الأكتف (الصفحة الحالية):
 *   - عنصر القائمة اللي أنت واقف على صفحته بيفضل أخضر بخلفية وحدود خفيفة
 *     وتحته خط (من NavLink + activeClassName).
 *   - لينك "عرض الكل" الأكتف مقفول عليه (trackActive={false}).
 *
 * التأثيرات:
 *   - عند الهوف على أي لينك: خط تحت الكلمة + لون أخضر.
 *
 * الـ Props:
 *   menu       : بيانات القسم (العنوان، المسار، العناصر)
 *   isDark     : الوضع داكن ولا فاتح
 *   language   : "ar" أو "en"
 *   text       : النصوص جاية من text.ts
 *   onNavigate : بتتنفذ لما تدوس على لينك (بتقفل القائمة)
 */

import NavLink from "./NavLink";
import type { Language, Menu } from "./types";
import type { NavText } from "../navbar/text";

type Props = {
  menu: Menu;
  isDark: boolean;
  language: Language;
  text: NavText;
  onNavigate: () => void;
};

export default function MegaMenu({
  menu,
  isDark,
  language,
  text,
  onNavigate,
}: Props) {
  const isArabic = language === "ar";

  return (
    // الصندوق الرئيسي للقائمة
    <div
      className={`absolute top-full z-50 w-[min(750px,90vw)] rounded-2xl border p-5 shadow-2xl ${
        isDark
          ? "border-green-400/20 bg-[#0d1422] shadow-[0_10px_50px_rgba(0,255,150,0.12)]"
          : "border-slate-200 bg-white shadow-slate-300/40"
      } ${isArabic ? "right-0" : "left-0"}`}
    >
      {/* ============ الهيدر: اسم القسم + عرض الكل ============ */}
      <div
        className={`mb-4 flex items-center justify-between border-b pb-4 ${
          isDark ? "border-white/10" : "border-slate-200"
        }`}
      >
        <h3 className="text-xl font-bold text-green-500">
          {menu.title[language]}
        </h3>

        {/* لينك عرض الكل: رايح لصفحة القسم الرئيسية */}
        <NavLink
          href={menu.href}
          trackActive={false}
          onClick={onNavigate}
          className="text-sm text-cyan-500 transition hover:text-green-500"
        >
          {text.viewAll} {isArabic ? "←" : "→"}
        </NavLink>
      </div>

      {/* ============ الشبكة: عناصر القسم ============ */}
      <div className="grid max-h-[65vh] grid-cols-2 gap-2 overflow-y-auto lg:grid-cols-3">
        {menu.items.map((item, i) => (
          <NavLink
            key={`${menu.href}-${i}`}
            href={`${menu.href}/${i + 1}`}
            onClick={onNavigate}
            // أكتف: حدود وخلفية وكتابة خضراء ثابتة
            activeClassName="!border-green-400/20 bg-green-400/10 !text-green-500"
            className={`group rounded-lg border border-transparent px-3 py-3 text-sm transition duration-300 hover:border-green-400/20 hover:bg-green-400/10 hover:text-green-500 ${
              isDark ? "text-gray-300" : "text-slate-700"
            }`}
          >
            {/* النجمة الصغيرة قبل اسم العنصر (زخرفة) */}
            <span
              aria-hidden="true"
              className={`text-cyan-500 transition group-hover:text-green-500 ${
                isArabic ? "ml-2" : "mr-2"
              }`}
            >
              ✧
            </span>
            {item[language]}
          </NavLink>
        ))}
      </div>

      {/* ============ الفوتر: عدد المنتجات والخدمات ============ */}
      <div
        className={`mt-4 border-t pt-3 text-center text-xs ${
          isDark
            ? "border-white/10 text-gray-500"
            : "border-slate-200 text-slate-500"
        }`}
      >
        {isArabic
          ? `اكتشفي ${menu.items.length} خدمة ومنتج`
          : `Explore ${menu.items.length} products and services`}
      </div>
    </div>
  );
}