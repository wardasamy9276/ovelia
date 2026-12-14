
"use client";

import NavLink from "@/app/sction/navbar/NavLink";
import { getFooterPath } from "./utils";
import type { FooterGroup, Language } from "./types";

type Props = {
  group: FooterGroup;
  language: Language;
};

export default function FooterLinkGroup({
  group,
  language,
}: Props) {
  return (
    <div>
      {/* عنوان العمود */}
      <h3 className="mb-6 text-sm font-bold text-white">
        <span className="mb-3 block h-[2px] w-8 rounded-full bg-gradient-to-r from-green-400 to-cyan-400" />

        {group.title[language]}
      </h3>

      {/* قائمة الروابط */}
      <ul className="space-y-4">
        {group.links.map((link, index) => (
          <li key={`${group.title.en}-${index}`}>
            <NavLink
              href={getFooterPath(language, link.href)}
              trackActive={false}
              className="group flex items-center gap-2 text-xs text-gray-400 transition duration-300 hover:translate-x-[-3px] hover:text-green-400"
            >
              {/* النجمة عند مرور الماوس */}
              <span
                aria-hidden="true"
                className="text-[10px] text-cyan-500 opacity-0 transition group-hover:opacity-100"
              >
                ✧
              </span>

              {/* النص حسب اللغة */}
              {link[language]}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
