export const getNavText = (isArabic: boolean) => ({
  brand: isArabic ? "أورفيليا" : "Orvelia",
  tech: isArabic ? "نوفا تك" : "NOVA TECH",
  com: isArabic ? "نوفا كوم" : "NOVA COM",
  search: isArabic
    ? "ابحث عن منتج أو خدمة أو تقنية..."
    : "Search for a product, service or technology...",
  searchLabel: isArabic ? "بحث" : "Search",
  clearSearch: isArabic ? "مسح البحث" : "Clear search",
  noResults: isArabic ? "لا توجد نتائج" : "No results found",
  language: isArabic ? "English" : "العربية",
  login: isArabic ? "تسجيل الدخول" : "Login",
  demo: isArabic ? "متجر العرض التوضيحي" : "Demo Store",
  viewAll: isArabic ? "عرض الكل" : "View All",
  openMenu: isArabic ? "فتح القائمة" : "Open Menu",
  main: isArabic ? "الروابط الرئيسية" : "Main Links",
  close: isArabic ? "إغلاق" : "Close",
  darkMode: isArabic ? "الوضع الداكن" : "Dark Mode",
  lightMode: isArabic ? "الوضع الفاتح" : "Light Mode",
});

export type NavText = ReturnType<typeof getNavText>;