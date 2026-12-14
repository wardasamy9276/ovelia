"use client";

/**
 * MobileMenu — قائمة الموبايل (موبايل مينيو)
 * -------------------------------------------------
 * القائمة اللي بتنزل تحت الشريط العلوي لما تدوس على زرار ☰ في الموبايل
 * (بتختفي على الشاشات الكبيرة md وما فوق). فيها سكرول لو طويلة
 * (أقصى ارتفاع 75% من الشاشة).
 *
 * محتواها من فوق لتحت:
 *   1) زرار تبديل الوضع (داكن/فاتح).
 *   2) زرار تبديل اللغة.
 *   3) الروابط الرئيسية (الرئيسية، من نحن، المدونة، اتصل بنا).
 *   4) الأقسام على شكل أكورديون: بتدوس على القسم يفتح عناصره، وبتدوس
 *      تاني يتقفل. بيتفتح قسم واحد بس في نفس الوقت.
 *      جوه كل قسم: لينك "عرض الكل" + كل عناصر القسم.
 *   5) أزرار الحساب (تسجيل الدخول + المتجر التجريبي).
 *
 * الأكتف (الصفحة الحالية):
 *   - زرار القسم اللي أنت واقف على صفحته (أو صفحة فرعية منه): أخضر + خط تحته.
 *   - عنصر القسم اللي أنت واقف على صفحته: أخضر + خط تحته (من NavLink).
 *   - لينك "عرض الكل": الأكتف مقفول عليه (trackActive={false}).
 *
 * التأثيرات:
 *   - عند الهوف على أي لينك: خط تحت الكلمة + لون أخضر.
 *
 * الـ Props:
 *   isDark           : الوضع داكن ولا فاتح
 *   mounted          : هل الصفحة اتحمّلت في المتصفح (لزرار الوضع)
 *   language         : "ar" أو "en"
 *   text             : النصوص جاية من text.ts
 *   onToggleTheme    : تبديل الوضع الداكن/الفاتح
 *   onToggleLanguage : تبديل اللغة
 *   onNavigate       : بتتنفذ لما تدوس على لينك (بتقفل القائمة)
 */

import { useState } from "react";
import { usePathname } from "next/navigation";
import NavLink from "./NavLink";
import ThemeButton from "./ThemeButton";
import LanguageButton from "./LanguageButton";
import MainLinks from "./MainLinks";
import AuthButtons from "./AuthButtons";
import { menus } from "./data/menus";
import type { Language } from "./types";
import type { NavText } from "../navbar/text";

type Props = {
  isDark: boolean;
  mounted: boolean;
  language: Language;
  text: NavText;
  onToggleTheme: () => void;
  onToggleLanguage: () => void;
  onNavigate: () => void;
};

export default function MobileMenu({
  isDark,
  mounted,
  language,
  text,
  onToggleTheme,
  onToggleLanguage,
  onNavigate,
}: Props) {
  // رقم القسم المفتوح في الأكورديون (null = كله مقفول)
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // المسار الحالي في المتصفح، عشان نعرف أنهي قسم هو الأكتف
  const pathname = usePathname();

  const isArabic = language === "ar";

  return (
    <nav
      aria-label={text.openMenu}
      className={`max-h-[75vh] overflow-y-auto border-t p-4 md:hidden ${
        isDark ? "border-white/10" : "border-slate-200"
      }`}
    >
      <div className="flex flex-col gap-3">
        {/* ============ 1) زرار الوضع داكن/فاتح ============ */}
        <div className="flex justify-center">
          <ThemeButton
            isDark={isDark}
            mounted={mounted}
            text={text}
            onToggle={onToggleTheme}
          />
        </div>

        {/* ============ 2) زرار اللغة ============ */}
        <LanguageButton
          isDark={isDark}
          text={text}
          onToggle={onToggleLanguage}
          variant="mobile"
        />

        {/* ============ 3) الروابط الرئيسية ============ */}
        <MainLinks
          isDark={isDark}
          language={language}
          text={text}
          onNavigate={onNavigate}
          variant="mobile"
        />

        {/* ============ 4) الأقسام (أكورديون) ============ */}
        <div
          className={`rounded-xl border p-2 ${
            isDark ? "border-white/10" : "border-slate-200"
          }`}
        >
          {menus.map((menu, index) => {
            // القسم أكتف لو المسار هو القسم نفسه أو صفحة فرعية منه
            const isCurrentPage =
              pathname === menu.href || pathname.startsWith(`${menu.href}/`);

            return (
              <div
                key={menu.href}
                className={`border-b last:border-none ${
                  isDark ? "border-white/10" : "border-slate-200"
                }`}
              >
                {/* زرار اسم القسم: بيفتح ويقفل العناصر */}
                <button
                  type="button"
                  aria-expanded={openIndex === index}
                  aria-current={isCurrentPage ? "page" : undefined}
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className={`flex w-full items-center justify-between px-3 py-3 text-sm font-semibold hover:underline hover:decoration-2 hover:underline-offset-4 ${
                    isDark ? "text-white" : "text-slate-800"
                  } ${
                    // أكتف الصفحة: أخضر + خط تحت الكلمة
                    isCurrentPage
                      ? "!text-green-500 underline decoration-2 underline-offset-4"
                      : ""
                  }`}
                >
                  <span>{menu.title[language]}</span>
                  {/* علامة + لما مقفول، و − لما مفتوح */}
                  <span>{openIndex === index ? "−" : "+"}</span>
                </button>

                {/* عناصر القسم: بتظهر بس لو القسم ده هو المفتوح */}
                {openIndex === index && (
                  <div className="flex flex-col gap-1 pb-3 ps-3">
                    {/* عرض الكل: رايح لصفحة القسم (الأكتف مقفول) */}
                    <NavLink
                      href={menu.href}
                      trackActive={false}
                      onClick={onNavigate}
                      className="py-1.5 text-xs font-bold text-cyan-500"
                    >
                      {text.viewAll} {isArabic ? "←" : "→"}
                    </NavLink>

                    {/* كل عناصر القسم */}
                    {menu.items.map((item, i) => (
                      <NavLink
                        key={i}
                        href={`${menu.href}/${i + 1}`}
                        onClick={onNavigate}
                        // أكتف: كتابة خضراء + خط تحتها (الخط من NavLink)
                        activeClassName="!text-green-500"
                        className={`py-1.5 text-xs transition ${
                          isDark
                            ? "text-gray-400 hover:text-green-400"
                            : "text-slate-600 hover:text-green-600"
                        }`}
                      >
                        ✧ {item[language]}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ============ 5) أزرار الحساب ============ */}
        <AuthButtons
          isDark={isDark}
          text={text}
          onNavigate={onNavigate}
          variant="mobile"
        />
      </div>
    </nav>
  );
}