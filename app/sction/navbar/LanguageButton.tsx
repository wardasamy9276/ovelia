/**
 * LanguageButton — زرار اللغة (لانجويج باتن)
 * -------------------------------------------------
 * زرار صغير بيبدّل لغة الموقع بين العربي والإنجليزي.
 * النص اللي عليه بيعرض اللغة التانية (يعني لو الموقع عربي بيكتب "English"
 * ولو إنجليزي بيكتب "العربية") مع أيقونة الكرة الأرضية 🌐.
 *
 * بيشتغل بشكلين (variant):
 *   - "desktop": نص بسيط في الشريط العلوي، بيتحول للأخضر عند الهوف.
 *   - "mobile" : زرار بحدود خضراء خفيفة جوه قائمة الموبايل.
 *
 * التأثيرات:
 *   - عند الهوف: خط تحت الكلمة (underline) + لون أخضر.
 *   - مفيش أكتف هنا لأنه زرار إجراء مش رابط لصفحة.
 *
 * الـ Props:
 *   isDark   : الوضع داكن ولا فاتح (بيغير لون الكتابة)
 *   text     : النصوص عربي/إنجليزي جاية من text.ts
 *   onToggle : بتتنفذ عند الضغط (بتستدعي toggleLanguage من LanguageContext)
 *   variant  : "desktop" (الافتراضي) أو "mobile"
 */

import type { NavText } from "../navbar/text";

type Props = {
  isDark: boolean;
  text: NavText;
  onToggle: () => void;
  variant?: "desktop" | "mobile";
};

export default function LanguageButton({
  isDark,
  text,
  onToggle,
  variant = "desktop",
}: Props) {
  // ===================== نسخة الموبايل =====================
  if (variant === "mobile") {
    return (
      <button
        type="button"
        onClick={onToggle}
        className="rounded-xl border border-green-400/30 p-4 text-center text-green-500 hover:underline hover:decoration-2 hover:underline-offset-4"
      >
        🌐 {text.language}
      </button>
    );
  }

  // ===================== نسخة الكمبيوتر =====================
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`transition hover:text-green-500 hover:underline hover:decoration-2 hover:underline-offset-4 ${
        isDark ? "text-gray-300" : "text-slate-600"
      }`}
    >
      🌐 {text.language}
    </button>
  );
}