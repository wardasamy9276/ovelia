/**
 * ThemeButton — زرار الوضع (ثيم باتن)
 * -------------------------------------------------
 * زرار على شكل كبسولة بيبدّل الموقع بين الوضع الداكن والوضع الفاتح.
 *
 * بيعرض إيه:
 *   - في الوضع الداكن: ☀️ "الوضع الفاتح" بلون أصفر (يعني اضغط تروح للفاتح).
 *   - في الوضع الفاتح: 🌙 "الوضع الداكن" بحدود رمادية، وعند الهوف أخضر.
 *
 * حالة التحميل (mounted):
 *   - لحد ما الصفحة تتحمّل في المتصفح، الزرار بيبقى معطّل (disabled)
 *     ويعرض نص "الوضع الداكن" ثابت، عشان نتجنب اختلاف بين السيرفر
 *     والمتصفح (hydration mismatch)، لأن الوضع المحفوظ بيتقرا من
 *     localStorage بعد التحميل.
 *
 * إمكانية الوصول:
 *   - aria-label بيقول للقارئ الصوتي هيحصل إيه عند الضغط.
 *   - aria-pressed بيبيّن هل الوضع الداكن شغال.
 *
 * التأثيرات:
 *   - عند الهوف (وهو مفعّل بس): خط تحت الكلمة + تغيير الحدود/الخلفية.
 *   - مفيش أكتف لأنه زرار إجراء مش رابط لصفحة.
 *
 * الـ Props:
 *   isDark    : هل الوضع الداكن شغال حالياً
 *   mounted   : هل الصفحة اتحمّلت في المتصفح
 *   text      : النصوص عربي/إنجليزي جاية من text.ts
 *   onToggle  : بتتنفذ عند الضغط (بتبدّل الوضع من useTheme)
 */

import type { NavText } from "../navbar/text";

type Props = {
  isDark: boolean;
  mounted: boolean;
  text: NavText;
  onToggle: () => void;
};

export default function ThemeButton({
  isDark,
  mounted,
  text,
  onToggle,
}: Props) {
  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={!mounted}
      aria-label={isDark ? text.lightMode : text.darkMode}
      aria-pressed={isDark}
      className={`inline-flex items-center justify-center gap-2 rounded-full border px-4 py-3 font-semibold transition enabled:hover:underline enabled:hover:decoration-2 enabled:hover:underline-offset-4 ${
        isDark
          ? "border-yellow-400/40 text-yellow-300 hover:bg-yellow-400/10"
          : "border-slate-300 text-slate-700 hover:border-green-400 hover:text-green-600"
      }`}
    >
      {/* الأيقونة: شمس في الداكن، قمر في الفاتح */}
      <span aria-hidden="true">{isDark ? "☀️" : "🌙"}</span>

      {/* النص: قبل التحميل بيظهر "الوضع الداكن" ثابت */}
      <span>
        {mounted ? (isDark ? text.lightMode : text.darkMode) : text.darkMode}
      </span>
    </button>
  );
}