/**
 * getFooterPath — بناء مسار لينك الفوتر
 * بيضيف كود اللغة قبل المسار: "/about" → "/ar/about".
 * والرئيسية "/" بتبقى "/ar" بس.
 *
 * ملحوظة: لينكات الشريط العلوي مفيهاش بريفكس لغة. لو موقعك مفيهوش
 * فولدر [lang] في app، شيل البريفكس من هنا وخلي الدالة ترجّع path زي ما هو.
 */
export const getFooterPath = (language: string, path: string) =>
  `/${language}${path === "/" ? "" : path}`;