// "use client";

// /**
//  * NavLink — رابط التنقل (ناڤ لينك)
//  * -------------------------------------------------
//  * الرابط الأساسي اللي بنستخدمه بدل <Link> العادي في كل الموقع.
//  *  1) Underline (خط تحت الكلمة) عند الهوف.
//  *  2) بيعرف لوحده هو "الأكتف" ولا لأ (لو أنت واقف على صفحته)،
//  *     وساعتها بيفضل الخط تحته + activeClassName.
//  *  3) trackActive={false} بيقفل الأكتف للروابط اللي مش مرتبطة بصفحة معينة
//  *     (زي مبدّل البراند).
//  */

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import type { ComponentProps } from "react";

// type NavLinkProps = ComponentProps<typeof Link> & {
//   // كلاسات إضافية بتتطبق بس لما اللينك يبقى أكتف
//   activeClassName?: string;
//   // لو false: اللينك عمره ما يبقى أكتف (الافتراضي true)
//   trackActive?: boolean;
// };

// export default function NavLink({
//   className = "",
//   activeClassName = "",
//   trackActive = true,
//   href,
//   ...props
// }: NavLinkProps) {
//   const pathname = usePathname();
//   const target = typeof href === "string" ? href : href.pathname ?? "";

//   // الرئيسية "/" لازم تتطابق بالظبط، باقي الصفحات تشمل الصفحات الفرعية
//   const isActive =
//     trackActive &&
//     (target === "/"
//       ? pathname === "/"
//       : pathname === target || pathname.startsWith(`${target}/`));

//   return (
//     <Link
//       {...props}
//       href={href}
//       aria-current={isActive ? "page" : undefined}
//       className={`${className} hover:underline hover:decoration-2 hover:underline-offset-4 ${
//         isActive
//           ? `underline decoration-2 underline-offset-4 ${activeClassName}`
//           : ""
//       }`}
//     />
//   );
// }


import NavLink from "./NavLink";
import type { NavText } from "../navbar/text";

type Props = {
  text: NavText;
  onNavigate: () => void;
};

export default function BrandSwitcher({ text, onNavigate }: Props) {
  return (
    <div className="hidden items-center rounded-full bg-current/10 p-1 lg:flex">
      <NavLink
        href="/"
        trackActive={false}
        onClick={onNavigate}
        className="rounded-full bg-gradient-to-r from-green-500/20 to-cyan-500/20 px-6 py-3 font-bold text-green-500"
      >
        {text.tech}
      </NavLink>
      <NavLink
        href="/"
        trackActive={false}
        onClick={onNavigate}
        className="px-5 py-3 font-bold text-cyan-500"
      >
        {text.com}
      </NavLink>
    </div>
  );
}