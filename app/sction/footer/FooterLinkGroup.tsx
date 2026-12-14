/**
 * FooterLinkGroup — مجموعة روابط الفوتر (فوتر لينك جروب)
 * -------------------------------------------------
 * عمود واحد من أعمدة الروابط في الفوتر (روابط سريعة، منتجات التجميل،
 * التقنيات، الحلول والخدمات). بنكرره لكل مجموعة من footerData.ts.
 *
 * شكله:
 *   - عنوان العمود بخط ملوّن (تدرّج أخضر → سماوي) فوقه.
 *   - تحته قايمة لينكات.
 *
 * التأثيرات على كل لينك عند الهوف:
 *   - خط تحت الكلمة (underline).
 *   - الكلمة تتحول للأخضر وتتحرك 3px ناحية الشمال.
 *   - النجمة الصغيرة ✧ بتظهر قبلها.
 * الأكتف مقفول (trackActive={false}) لأن فيه لينكات كتير على نفس المسار.
 *
 * الـ Props:
 *   group    : بيانات المجموعة (العنوان + اللينكات)
 *   language : "ar" أو "en"
 */

import NavLink from "@/app/sction/navbar/NavLink";
import { getFooterPath } from "./utils";
import type { FooterGroup, Language } from "./types";

type Props = {
  group: FooterGroup;
  language: Language;
};

export default function FooterLinkGroup({ group, language }: Props) {
  return (
    <div>
      {/* عنوان العمود مع الخط الملوّن فوقه */}
      <h3 className="mb-6 text-sm font-bold text-white">
        <span className="mb-3 block h-[2px] w-8 rounded-full bg-gradient-to-r from-green-400 to-cyan-400" />
        {group.title[language]}
      </h3>

      {/* قايمة اللينكات */}
      <ul className="space-y-4">
        {group.links.map((link, index) => (
          <li key={`${group.title.en}-${index}`}>
            <NavLink
              href={getFooterPath(language, link.href)}
              trackActive={false}
              className="group flex items-center gap-2 text-xs text-gray-400 transition duration-300 hover:translate-x-[-3px] hover:text-green-400"
            >
              {/* النجمة بتظهر عند الهوف بس */}
              <span
                aria-hidden="true"
                className="text-[10px] text-cyan-500 opacity-0 transition group-hover:opacity-100"
              >
                ✧
              </span>
              {link[language]}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}