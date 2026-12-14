"use client";

/**
 * ClientLayoutWrapper — غلاف الصفحات (كلاينت ليأوت راپر)
 * -------------------------------------------------
 * الكومبوننت اللي بيلف كل صفحات الموقع (بيتستخدم في app/layout.tsx).
 * هو اللي بيقرر إيه اللي يظهر حوالين محتوى الصفحة.
 *
 * بيعمل إيه:
 *   1) شاشة البداية (SplashScreen):
 *      بتظهر أول ما الموقع يتفتح، ولما تخلص بتختفي ويظهر الموقع.
 *      ما بتظهرش في صفحات الداشبورد.
 *
 *   2) الموقع نفسه (جوه AnimatedSite):
 *      بعد ما شاشة البداية تخلص بيظهر:
 *        - الشريط العلوي (Navbar)
 *        - محتوى الصفحة (children)
 *        - الفوتر (Footer)
 *
 *   3) صفحات الداشبورد (/dashboard):
 *      بيشيل منها الشريط العلوي والفوتر وشاشة البداية، وبيعرض محتوى
 *      الصفحة بس، لأن الداشبورد ليه تصميمه الخاص (سايد بار وهيدر).
 *
 * الحالات (State):
 *   showSplash : هل شاشة البداية لسه شغالة؟ (true في الأول)
 *
 * المتغيرات:
 *   pathname         : المسار الحالي في المتصفح
 *   isDashboard      : هل أنت جوه صفحات الداشبورد؟
 *   shouldShowSplash : نعرض شاشة البداية؟ (شغالة + مش داشبورد)
 *
 * الـ Props:
 *   children : محتوى الصفحة الحالية (بييجي من Next.js)
 */



/**
 * ClientLayoutWrapper
 * الغلاف الخارجي بيحتوي على Suspense لحل مشكلة usePathname أثناء Build.
 * المكوّن الداخلي مسؤول عن تشغيل الموقع وشاشة البداية والداشبورد.
 */

import React, { Suspense, useState } from "react";
import { usePathname } from "next/navigation";

import SplashScreen from "./SplashScreen";
import AnimatedSite from "@/app/components/AnimatedSite";
import Navbar from "@/app/sction/navbar/navbar";
import Footer from "@/app/sction/footer/footer";

export default function ClientLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={null}>
      <ClientLayoutContent>{children}</ClientLayoutContent>
    </Suspense>
  );
}

function ClientLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  // المسار الحالي في المتصفح
  const pathname = usePathname();

  // هل الصفحة الحالية جزء من الداشبورد؟
  const isDashboard = pathname?.startsWith("/dashboard");

  // هل شاشة البداية لسه شغالة؟
  const [showSplash, setShowSplash] = useState(true);

  // نعرض شاشة البداية بس لو لسه شغالة ومش في الداشبورد
  const shouldShowSplash = showSplash && !isDashboard;

  return (
    <>
      {/* شاشة البداية */}
      {shouldShowSplash && (
        <SplashScreen onFinish={() => setShowSplash(false)} />
      )}

      {/* الموقع */}
      {!shouldShowSplash && (
        <AnimatedSite>
          {/* الشريط العلوي */}
          {!isDashboard && <Navbar />}

          {/* محتوى الصفحة */}
          <main>{children}</main>

          {/* الفوتر */}
          {!isDashboard && <Footer />}
        </AnimatedSite>
      )}
    </>
  );
}
