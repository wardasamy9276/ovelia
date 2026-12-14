/**
 * MainLinks — الروابط الرئيسية (مين لينكس)
 * -------------------------------------------------
 * الأربع روابط الأساسية للموقع:
 *   الرئيسية "/"  |  من نحن "/about"  |  المدونة "/blog"  |  اتصل بنا "/contact"
 *
 * بتشتغل بشكلين (variant):
 *   - "desktop": صف أفقي في نص الشريط العلوي تحت اللوجو.
 *   - "mobile" : قائمة رأسية جوه صندوق بعنوان "الروابط الرئيسية"
 *                في قائمة الموبايل.
 *
 * الأكتف (الصفحة الحالية):
 *   اللينك بتاع الصفحة اللي أنت واقف عليها بيفضل أخضر بخلفية خفيفة
 *   وتحته خط طول الوقت (مش بس عند الهوف). ده بيتحسب أوتوماتيك من NavLink،
 *   واللون الخاص بالأكتف متحدد في activeClassName.
 *
 * التأثيرات:
 *   - عند الهوف: خط تحت الكلمة + لون أخضر + خلفية خفيفة.
 *
 * الـ Props:
 *   isDark     : الوضع داكن ولا فاتح
 *   language   : "ar" أو "en" (لاختيار لغة اسم اللينك)
 *   text       : النصوص جاية من text.ts
 *   onNavigate : بتتنفذ لما تدوس على لينك (عادةً بتقفل القوائم)
 *   variant    : "desktop" (الافتراضي) أو "mobile"
 */

import NavLink from "./NavLink";
import type { Language } from "./types";
import type { NavText } from "../navbar/text";

// قائمة الروابط: الاسم بالعربي والإنجليزي + المسار
const mainLinks = [
  { ar: "الرئيسية", en: "Home", href: "/" },
  { ar: "من نحن", en: "About Us", href: "/about" },
  { ar: "المدونة", en: "Blog", href: "/blog" },
  { ar: "اتصل بنا", en: "Contact Us", href: "/contact" },
];

type Props = {
  isDark: boolean;
  language: Language;
  text: NavText;
  onNavigate: () => void;
  variant?: "desktop" | "mobile";
};

export default function MainLinks({
  isDark,
  language,
  text,
  onNavigate,
  variant = "desktop",
}: Props) {
  // ===================== نسخة الموبايل =====================
  if (variant === "mobile") {
    return (
      // الصندوق اللي حوالين الروابط
      <div
        className={`rounded-xl border p-2 ${
          isDark ? "border-white/10" : "border-slate-200"
        }`}
      >
        {/* عنوان الصندوق: "الروابط الرئيسية" */}
        <h3 className="px-3 py-2 text-sm font-bold text-cyan-500">
          {text.main}
        </h3>

        {/* الروابط تحت بعض */}
        {mainLinks.map((link) => (
          <NavLink
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            // أكتف: كتابة خضراء + خلفية خضراء خفيفة (+ الخط من NavLink)
            activeClassName="!text-green-500 bg-green-400/10"
            className={`block rounded-lg px-3 py-2.5 text-sm transition ${
              isDark
                ? "text-gray-300 hover:bg-white/5 hover:text-green-400"
                : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            {link[language]}
          </NavLink>
        ))}
      </div>
    );
  }

  // ===================== نسخة الكمبيوتر =====================
  return (
    // الصف الأفقي: الروابط في النص، وخط فاصل تحته
    <div
      className={`flex flex-wrap items-center justify-center gap-1 border-b px-4 py-2 ${
        isDark ? "border-white/5" : "border-slate-100"
      }`}
    >
      {mainLinks.map((link) => (
        <NavLink
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          // أكتف: نفس شكل الهوف بس ثابت (أخضر + خلفية خفيفة + خط تحته)
          activeClassName="!text-green-500 bg-green-400/10"
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition duration-300 hover:bg-green-400/10 hover:text-green-500 ${
            isDark ? "text-gray-300" : "text-slate-700"
          }`}
        >
          {link[language]}
        </NavLink>
      ))}
    </div>
  );
}