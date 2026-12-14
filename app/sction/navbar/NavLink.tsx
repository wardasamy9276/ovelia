"use client";

/**
 * NavLink — رابط التنقل (ناڤ لينك)
 * -------------------------------------------------
 * الرابط الأساسي اللي بنستخدمه بدل <Link> العادي في كل الموقع.
 *  1) Underline (خط تحت الكلمة) عند الهوف.
 *  2) بيعرف لوحده هو "الأكتف" ولا لأ (لو أنت واقف على صفحته)،
 *     وساعتها بيفضل الخط تحته + activeClassName.
 *  3) trackActive={false} بيقفل الأكتف للروابط اللي مش مرتبطة بصفحة معينة
 *     (زي الشعار ومبدّل البراند).
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

type NavLinkProps = ComponentProps<typeof Link> & {
  // كلاسات إضافية بتتطبق بس لما اللينك يبقى أكتف
  activeClassName?: string;
  // لو false: اللينك عمره ما يبقى أكتف (الافتراضي true)
  trackActive?: boolean;
};

export default function NavLink({
  className = "",
  activeClassName = "",
  trackActive = true,
  href,
  ...props
}: NavLinkProps) {
  // المسار الحالي اللي أنت واقف عليه في المتصفح
  const pathname = usePathname();
  const target = typeof href === "string" ? href : href.pathname ?? "";

  // الرئيسية "/" لازم تتطابق بالظبط، باقي الصفحات تشمل الصفحات الفرعية
  const isActive =
    trackActive &&
    (target === "/"
      ? pathname === "/"
      : pathname === target || pathname.startsWith(`${target}/`));

  return (
    <Link
      {...props}
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={`${className} hover:underline hover:decoration-2 hover:underline-offset-4 ${
        isActive
          ? `underline decoration-2 underline-offset-4 ${activeClassName}`
          : ""
      }`}
    />
  );
}