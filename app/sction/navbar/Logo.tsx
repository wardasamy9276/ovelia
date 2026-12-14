/**
 * Logo — الشعار (لوجو)
 * -------------------------------------------------
 * اسم البراند "أورفيليا" / "Orvelia" مع نجمة ✧ خضراء متوهجة جنبه،
 * وهو في أقصى بداية الشريط العلوي.
 *
 * بيعمل إيه:
 *   - لما تدوس عليه بيودّيك للصفحة الرئيسية "/".
 *   - بيقفل أي قائمة مفتوحة (onNavigate).
 *   - الاسم بيتغير أوتوماتيك حسب اللغة (من text.brand).
 *
 * التأثيرات:
 *   - عند الهوف: خط تحت الكلمة (underline).
 *   - الأكتف مقفول (trackActive={false}): الشعار عمره ما بيفضل
 *     عليه خط حتى لو أنت في الصفحة الرئيسية، لأن ده شعار مش عنصر قائمة.
 *
 * الـ Props:
 *   text       : النصوص عربي/إنجليزي جاية من text.ts
 *   onNavigate : بتتنفذ لما تدوس على الشعار (عادةً بتقفل القوائم)
 */

import NavLink from "./NavLink";
import type { NavText } from "../navbar/text";

type Props = {
  text: NavText;
  onNavigate: () => void;
};

export default function Logo({ text, onNavigate }: Props) {
  return (
    <NavLink
      href="/"
      trackActive={false}
      onClick={onNavigate}
      className="flex items-center gap-3 text-3xl font-extrabold tracking-tight md:text-4xl"
    >
      {/* اسم البراند */}
      <span>{text.brand}</span>

      {/* النجمة الخضراء المتوهجة (زخرفة) */}
      <span
        aria-hidden="true"
        className="text-4xl text-green-400 drop-shadow-[0_0_15px_#00ff88]"
      >
        ✧
      </span>
    </NavLink>
  );
}