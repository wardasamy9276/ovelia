/**
 * SearchPanel — لوحة البحث (سيرش بانل)
 * -------------------------------------------------
 * اللوحة اللي بتنزل تحت الشريط العلوي لما تدوس على أيقونة البحث ⌕.
 *
 * شكلها من فوق لتحت:
 *   1) خانة كتابة: بتكتب فيها اسم منتج أو خدمة أو تقنية.
 *      وفيها زرار ✕ لمسح الكلمة (بيظهر بس لو فيه كتابة،
 *      وبيتحط على الشمال في العربي وعلى اليمين في الإنجليزي).
 *   2) صندوق النتايج: بيظهر بس لما تكتب حاجة، وفيه سكرول لو النتايج كتير.
 *
 * بتعمل إيه:
 *   - بتدوّر في كل عناصر كل الأقسام (من data/menus.ts) بالعربي والإنجليزي
 *     مع بعض، ومش بتفرق بين الحروف الكبيرة والصغيرة.
 *   - كل نتيجة بتعرض اسم العنصر + اسم القسم اللي تبعه بخط صغير.
 *   - لما تدوس على نتيجة: بتمسح الكتابة وتقفل اللوحة وتودّيك لصفحة القسم.
 *   - لو مفيش نتايج بتظهر رسالة "لا توجد نتائج".
 *
 * التأثيرات:
 *   - عند الهوف على نتيجة: خط تحت الكلمة + خلفية وكتابة خضراء.
 *   - الأكتف مقفول (trackActive={false}): لأن أكتر من نتيجة بتودّي لنفس
 *     صفحة القسم، فكان هيظهر خط تحتهم كلهم مرة واحدة.
 *
 * الـ Props:
 *   isDark   : الوضع داكن ولا فاتح
 *   language : "ar" أو "en"
 *   text     : النصوص جاية من text.ts
 *   value    : الكلمة المكتوبة حالياً في خانة البحث
 *   onChange : بتتنفذ مع كل حرف بتكتبه (أو لما تمسح)
 *   onSelect : بتتنفذ لما تختار نتيجة (بتقفل اللوحة والقوائم)
 */

import NavLink from "./NavLink";
import { menus } from "../navbar/data/menus";
import type { Language } from "./types";
import type { NavText } from "../navbar/text";

type Props = {
  isDark: boolean;
  language: Language;
  text: NavText;
  value: string;
  onChange: (value: string) => void;
  onSelect: () => void;
};

export default function SearchPanel({
  isDark,
  language,
  text,
  value,
  onChange,
  onSelect,
}: Props) {
  const isArabic = language === "ar";

  // الكلمة بعد تنضيفها من المسافات وتحويلها لحروف صغيرة
  const normalizedSearch = value.trim().toLowerCase();

  // نفلتر عناصر كل قسم: لو مفيش كتابة بنرجّع قايمة فاضية
  const filteredMenus = menus.map((menu) => ({
    ...menu,
    items: normalizedSearch
      ? menu.items.filter((item) =>
          `${item.ar} ${item.en}`.toLowerCase().includes(normalizedSearch)
        )
      : [],
  }));

  // هل فيه نتيجة واحدة على الأقل في أي قسم؟
  const hasResults = filteredMenus.some((menu) => menu.items.length > 0);

  return (
    <div
      className={`border-t p-4 ${
        isDark ? "border-white/10" : "border-slate-200"
      }`}
    >
      {/* ============ خانة الكتابة ============ */}
      <div className="relative">
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={text.search}
          aria-label={text.searchLabel}
          className={`w-full rounded-xl border border-cyan-400/30 px-5 py-3 outline-none transition focus:border-cyan-400 ${
            isDark
              ? "bg-[#111827] text-white placeholder:text-gray-400"
              : "bg-slate-50 text-slate-900 placeholder:text-slate-400"
          }`}
        />

        {/* زرار مسح الكلمة: بيظهر بس لو فيه كتابة */}
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label={text.clearSearch}
            className="absolute top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-500"
            style={isArabic ? { left: "18px" } : { right: "18px" }}
          >
            ✕
          </button>
        )}
      </div>

      {/* ============ صندوق النتايج: بيظهر بس لما تكتب ============ */}
      {normalizedSearch && (
        <div
          className={`mt-4 max-h-[350px] overflow-y-auto rounded-xl border p-3 ${
            isDark
              ? "border-white/10 bg-[#111827]"
              : "border-slate-200 bg-white"
          }`}
        >
          {hasResults ? (
            filteredMenus.map((menu) =>
              menu.items.map((item, i) => (
                <NavLink
                  key={`${menu.href}-${i}`}
                  href={menu.href}
                  trackActive={false}
                  onClick={() => {
                    // نمسح الكتابة ونقفل اللوحة بعد اختيار النتيجة
                    onChange("");
                    onSelect();
                  }}
                  className={`block rounded-lg p-3 text-sm transition hover:bg-green-400/10 hover:text-green-500 ${
                    isDark ? "text-gray-300" : "text-slate-700"
                  }`}
                >
                  ✧ {item[language]}
                  {/* اسم القسم اللي العنصر تابع له */}
                  <span className="mx-2 text-xs text-gray-500">
                    {menu.title[language]}
                  </span>
                </NavLink>
              ))
            )
          ) : (
            // مفيش نتايج
            <p className="p-4 text-center text-gray-400">{text.noResults}</p>
          )}
        </div>
      )}
    </div>
  );
}