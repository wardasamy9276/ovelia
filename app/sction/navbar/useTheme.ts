"use client";

/**
 * useTheme — هوك الوضع (يوز ثيم)
 * -------------------------------------------------
 * هوك (Hook) مسؤول عن الوضع الداكن/الفاتح للموقع كله.
 * مش بيرسم حاجة على الشاشة، بيدّي لـ Navbar ثلاث حاجات:
 *
 *   isDark      : هل الوضع الداكن شغال حالياً (true/false).
 *   mounted     : هل الصفحة اتحمّلت في المتصفح؟ بيفضل false لحد ما الـ
 *                 useEffect الأول يخلص. بنستخدمه عشان نتجنب اختلاف بين
 *                 السيرفر والمتصفح (hydration mismatch)، لأن الوضع المحفوظ
 *                 موجود في localStorage ومش متاح على السيرفر.
 *   toggleTheme : دالة بتقلب الوضع من داكن لفاتح والعكس.
 *
 * بيعمل إيه بالترتيب:
 *   1) أول ما الصفحة تتحمّل: يقرا الوضع المحفوظ من localStorage
 *      (المفتاح "orvelia-theme"). لو مفيش وضع محفوظ، بيبص على الصفحة نفسها:
 *      لو الـ <html> عليه كلاس "dark" يبقى داكن، غير كده فاتح.
 *   2) كل ما الوضع يتغير (وبعد التحميل): بيحط كلاس "dark" أو "light"
 *      على عنصر <html> (عشان Tailwind والـ CSS يشتغلوا)، وبيحفظ الاختيار
 *      في localStorage عشان يفضل بعد ما تقفل الصفحة وتفتحها تاني.
 *
 * ملحوظة: القيمة الافتراضية isDark = true (داكن) لحد ما الوضع الحقيقي
 * يتقرا بعد التحميل.
 */

import { useEffect, useState } from "react";

export function useTheme() {
  // هل الصفحة اتحمّلت في المتصفح؟
  const [mounted, setMounted] = useState(false);

  // الوضع الحالي: الافتراضي داكن
  const [isDark, setIsDark] = useState(true);

  // ===== 1) أول تحميل: قراءة الوضع المحفوظ =====
  useEffect(() => {
    const savedTheme = localStorage.getItem("orvelia-theme");

    if (savedTheme === "dark" || savedTheme === "light") {
      // فيه وضع محفوظ من زيارة قبل كده: نستخدمه
      setIsDark(savedTheme === "dark");
    } else {
      // مفيش وضع محفوظ: نمشي على اللي موجود على <html>
      setIsDark(document.documentElement.classList.contains("dark"));
    }

    setMounted(true);
  }, []);

  // ===== 2) عند أي تغيير في الوضع: نطبقه ونحفظه =====
  useEffect(() => {
    // مننفذش حاجة قبل التحميل عشان منكتبش الوضع الافتراضي فوق المحفوظ
    if (!mounted) return;

    const html = document.documentElement;

    // نبدّل الكلاسات على <html>
    html.classList.toggle("dark", isDark);
    html.classList.toggle("light", !isDark);

    // نحفظ الاختيار في المتصفح
    localStorage.setItem("orvelia-theme", isDark ? "dark" : "light");
  }, [isDark, mounted]);

  // دالة قلب الوضع: داكن ↔ فاتح
  const toggleTheme = () => setIsDark((prev) => !prev);

  return { isDark, mounted, toggleTheme };
}