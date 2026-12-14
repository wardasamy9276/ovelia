"use client";

/**
 * DesktopMenus — قوائم الكمبيوتر (ديسكتوب مينيوز)
 * -------------------------------------------------
 * صف أسماء الأقسام الرئيسية (منتجات التجميل، العيون والرموش، المكياج...)
 * اللي بيظهر تحت الشريط العلوي على الشاشات الكبيرة.
 *
 * بتعمل إيه:
 *   - بتعرض زرار لكل قسم من data/menus.ts.
 *   - لما الماوس يدخل على القسم (hover) أو تدوس عليه، بتفتح القائمة الكبيرة
 *     (MegaMenu) تحته.
 *   - لما الماوس يخرج، بتتقفل بعد تأخير بسيط (التأخير متحكم فيه من Navbar).
 *
 * حالات الزرار:
 *   1) عادي: كتابة بيضاء (داكن) أو رمادي غامق (فاتح).
 *   2) هوف: خط تحت الكلمة + لون أخضر + خلفية خفيفة.
 *   3) القائمة مفتوحة (activeMenu): خلفية خضراء خفيفة وكتابة خضراء.
 *   4) أكتف الصفحة: لو أنت واقف على صفحة القسم أو أي صفحة فرعية منه
 *      (مثلاً /beauty أو /beauty/5)، الاسم بيفضل أخضر وتحته خط طول الوقت.
 *
 * الـ Props:
 *   isDark     : الوضع داكن ولا فاتح
 *   language   : "ar" أو "en" (لاختيار لغة العنوان)
 *   text       : النصوص جاية من text.ts
 *   activeMenu : رقم القسم المفتوح حالياً (أو null لو مفيش)
 *   onToggle   : فتح/قفل القسم عند الضغط
 *   onEnter    : بتتنفذ لما الماوس يدخل على قسم
 *   onLeave    : بتتنفذ لما الماوس يخرج من القسم
 *   onNavigate : بتتنفذ لما تدوس على لينك جوه القائمة (بتقفلها)
 */

import { usePathname } from "next/navigation";
import MegaMenu from "./MegaMenu";
import { menus } from "./data/menus";
import type { Language } from "./types";
import type { NavText } from "../navbar/text";

type Props = {
  isDark: boolean;
  language: Language;
  text: NavText;
  activeMenu: number | null;
  onToggle: (index: number) => void;
  onEnter: (index: number) => void;
  onLeave: () => void;
  onNavigate: () => void;
};

export default function DesktopMenus({
  isDark,
  language,
  text,
  activeMenu,
  onToggle,
  onEnter,
  onLeave,
  onNavigate,
}: Props) {
  // المسار الحالي في المتصفح، عشان نعرف أنهي قسم هو الأكتف
  const pathname = usePathname();

  return (
    // الصف كله: أقسام جنب بعض في النص، وتنزل سطر جديد لو الشاشة ضيقة
    <div className="flex flex-wrap items-center justify-center gap-1 px-4 py-3">
      {menus.map((menu, index) => {
        // القسم أكتف لو المسار هو القسم نفسه أو صفحة فرعية منه
        const isCurrentPage =
          pathname === menu.href || pathname.startsWith(`${menu.href}/`);

        return (
          // غلاف القسم: relative عشان القائمة الكبيرة تتموضع تحته
          <div
            key={menu.href}
            className="relative"
            onMouseEnter={() => onEnter(index)}
            onMouseLeave={onLeave}
          >
            {/* زرار اسم القسم */}
            <button
              type="button"
              aria-expanded={activeMenu === index}
              aria-current={isCurrentPage ? "page" : undefined}
              onClick={() => onToggle(index)}
              className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition hover:underline hover:decoration-2 hover:underline-offset-4 ${
                activeMenu === index
                  ? // القائمة مفتوحة
                    "bg-green-400/10 text-green-500"
                  : isDark
                  ? "text-white hover:bg-white/5 hover:text-green-400"
                  : "text-slate-800 hover:bg-slate-100 hover:text-green-600"
              } ${
                // أكتف الصفحة: خط تحت الكلمة ولون أخضر ثابت
                isCurrentPage
                  ? "!text-green-500 underline decoration-2 underline-offset-4"
                  : ""
              }`}
            >
              {menu.title[language]}
              <span className="text-xs">⌄</span>
            </button>

            {/* القائمة الكبيرة: بتظهر بس لو القسم ده هو المفتوح */}
            {activeMenu === index && (
              <MegaMenu
                menu={menu}
                isDark={isDark}
                language={language}
                text={text}
                onNavigate={onNavigate}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}