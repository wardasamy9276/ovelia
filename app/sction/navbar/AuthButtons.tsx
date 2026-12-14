/**
 * AuthButtons — أزرار الحساب (أوث باتنز)
 * -------------------------------------------------
 * بتعرض زرارين في الشريط العلوي:
 *   1) تسجيل الدخول        → /login
 *   2) متجر العرض التوضيحي → /demo
 *
 * بتشتغل بشكلين (variant):
 *   - "desktop": زرارين على شكل كبسولة (rounded-full) جنب بعض في الشريط العلوي.
 *   - "mobile" : زرارين مستطيلين تحت بعض جوه قائمة الموبايل.
 *
 * التأثيرات:
 *   - عند الهوف: يظهر خط تحت الكلمة (underline) وتتغير الحدود/الخلفية.
 *
 * الـ Props:
 *   isDark     : الوضع داكن ولا فاتح (بيغير الألوان)
 *   text       : النصوص عربي/إنجليزي جاية من text.ts
 *   onNavigate : بتتنفذ لما تدوس على أي زرار (عادةً بتقفل القوائم)
 *   variant    : "desktop" (الافتراضي) أو "mobile"
 */

import NavLink from "./NavLink";
import type { NavText } from "../navbar/text";

type Props = {
  isDark: boolean;
  text: NavText;
  onNavigate: () => void;
  variant?: "desktop" | "mobile";
};

export default function AuthButtons({
  isDark,
  text,
  onNavigate,
  variant = "desktop",
}: Props) {
  // ===================== نسخة الموبايل =====================
  if (variant === "mobile") {
    return (
      // الحاوية: الزرارين تحت بعض بمسافة صغيرة بينهم
      <div className="flex flex-col gap-2 pt-2">
        {/* زرار تسجيل الدخول */}
        <NavLink
          href="/login"
          onClick={onNavigate}
          className={`rounded-xl border py-3 text-center transition ${
            isDark
              ? "border-white/10 text-white"
              : "border-slate-300 text-slate-800"
          }`}
        >
          {text.login}
        </NavLink>

        {/* زرار متجر العرض التوضيحي */}
        <NavLink
          href="/demo"
          onClick={onNavigate}
          className="rounded-xl border border-green-400 py-3 text-center text-cyan-500"
        >
          {text.demo}
        </NavLink>
      </div>
    );
  }

  // ===================== نسخة الكمبيوتر =====================
  return (
    <>
      {/* زرار تسجيل الدخول: كبسولة، وعند الهوف الحدود والكتابة سماوي */}
      <NavLink
        href="/login"
        onClick={onNavigate}
        className={`rounded-full border px-6 py-3 transition hover:border-cyan-400 hover:text-cyan-500 ${
          isDark ? "border-white/10" : "border-slate-300"
        }`}
      >
        {text.login}
      </NavLink>

      {/* زرار المتجر التجريبي: حدود خضراء، وعند الهوف خلفية خضراء خفيفة */}
      <NavLink
        href="/demo"
        onClick={onNavigate}
        className="rounded-full border border-green-400 px-6 py-3 text-cyan-500 transition hover:bg-green-400/10"
      >
        {text.demo}
      </NavLink>
    </>
  );
}