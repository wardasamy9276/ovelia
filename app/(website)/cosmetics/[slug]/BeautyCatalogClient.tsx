// "use client";

// import React, { useEffect, useMemo, useState } from "react";
// import {
//   Search,
//   ShoppingBag,
//   Sparkles,
//   ChevronLeft,
//   ChevronRight,
//   X,
//   Plus,
//   Minus,
//   Trash2,
//   Check,
//   Layers,
//   Eye,
//   Heart,
//   Crown,
//   SlidersHorizontal,
//   MapPin,
//   Phone,
//   User,
//   CreditCard,
//   Banknote,
//   ArrowRight,
//   CheckCircle2,
// } from "lucide-react";
// import { useLanguage } from "@/app/context/LanguageContext";
// import { CATEGORIES, RAW_CATALOG } from "./data/cosmeticsToolsData";

// const PAGE_SIZE = 12;
// const CART_STORAGE_KEY = "orvelia_beauty_cart_v1";
// const FAV_STORAGE_KEY = "orvelia_beauty_fav_v1";

// export interface ProductItem {
//   id: string;
//   categories: string[];
//   typeAr: string;
//   typeEn: string;
//   shadeAr: string;
//   shadeEn: string;
//   nameAr: string;
//   nameEn: string;
//   descAr: string;
//   descEn: string;
//   price: number;
//   accent: string;
// }

// export interface CartEntry {
//   product: ProductItem;
//   qty: number;
// }

// interface OrderSummary {
//   orderNumber: string;
//   customerName: string;
//   phone: string;
//   address: string;
//   paymentMethod: "cod" | "card";
//   total: number;
//   itemsCount: number;
// }

// export default function BeautyCatalog() {
//   const { language } = useLanguage();
//   const isArabic = language === "ar";

//   const [selectedCategory, setSelectedCategory] = useState<string>("all-beauty");
//   const [searchQuery, setSearchQuery] = useState<string>("");
//   const [sortBy, setSortBy] = useState<string>("featured");
//   const [currentPage, setCurrentPage] = useState<number>(1);

//   const [favorites, setFavorites] = useState<string[]>(() => {
//     if (typeof window === "undefined") return [];
//     try {
//       const saved = window.localStorage.getItem(FAV_STORAGE_KEY);
//       return saved ? (JSON.parse(saved) as string[]) : [];
//     } catch {
//       return [];
//     }
//   });

//   const [cart, setCart] = useState<CartEntry[]>(() => {
//     if (typeof window === "undefined") return [];
//     try {
//       const saved = window.localStorage.getItem(CART_STORAGE_KEY);
//       return saved ? (JSON.parse(saved) as CartEntry[]) : [];
//     } catch {
//       return [];
//     }
//   });

//   const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
//   const [checkoutStep, setCheckoutStep] = useState<"bag" | "form" | "success">(
//     "bag"
//   );
//   const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);

//   // Checkout form fields
//   const [customerName, setCustomerName] = useState<string>("");
//   const [phone, setPhone] = useState<string>("");
//   const [address, setAddress] = useState<string>("");
//   const [paymentMethod, setPaymentMethod] = useState<"cod" | "card">("cod");
//   const [formError, setFormError] = useState<string>("");
//   const [lastOrder, setLastOrder] = useState<OrderSummary | null>(null);

//   useEffect(() => {
//     try {
//       window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
//     } catch {
//       // ignore storage quota errors
//     }
//   }, [cart]);

//   useEffect(() => {
//     try {
//       window.localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(favorites));
//     } catch {
//       // ignore storage quota errors
//     }
//   }, [favorites]);

//   const t = {
//     brand: isArabic ? "أورفيليا بيوتي" : "ORVELIA BEAUTY",
//     tagline: isArabic
//       ? "كتالوج تجميل متكامل للعيون، الحواجب، الشفاه، البشرة، الأظافر، الشعر والإكسسوارات"
//       : "Complete beauty catalog across eyes, brows, lips, complexion, nails, hair & accessories",
//     searchPlaceholder: isArabic
//       ? "ابحثي بالاسم، النوع، الدرجة، أو الوصف..."
//       : "Search by name, type, shade, or description...",
//     sortLabel: isArabic ? "الترتيب:" : "Sort:",
//     sortFeatured: isArabic ? "المميزة" : "Featured",
//     sortPriceAsc: isArabic ? "السعر: الأقل إلى الأعلى" : "Price: Low to High",
//     sortPriceDesc: isArabic ? "السعر: الأعلى إلى الأقل" : "Price: High to Low",
//     sortName: isArabic ? "الاسم أبجدياً" : "Name A–Z",
//     allCategories: isArabic ? "كل الفئات" : "All Categories",
//     resultsCount: (count: number, total: number) =>
//       isArabic
//         ? `عرض ${count} من أصل ${total} منتج`
//         : `Showing ${count} of ${total} products`,
//     shade: isArabic ? "الدرجة" : "Shade",
//     addToBag: isArabic ? "أضيفي للشراء" : "Add to Buy",
//     added: isArabic ? "في الحقيبة" : "In Bag",
//     buyNow: isArabic ? "اشتري الآن" : "Buy Now",
//     quickView: isArabic ? "معاينة سريعة" : "Quick View",
//     favorite: isArabic ? "المفضلة" : "Favorite",
//     bagTitle: isArabic ? "حقيبة الشراء" : "Purchase Bag",
//     checkoutTitle: isArabic ? "بيانات التوصيل والطلب" : "Delivery & Checkout",
//     emptyBag: isArabic
//       ? "حقيبة الشراء فارغة حالياً. اختاري أي منتج يعجبكِ لإضافته."
//       : "Your purchase bag is empty. Add any item you like to buy.",
//     subtotal: isArabic ? "الإجمالي المستحق" : "Total Due",
//     continueToCheckout: isArabic ? "متابعة لإتمام الشراء" : "Continue to Checkout",
//     backToBag: isArabic ? "العودة للحقيبة" : "Back to Bag",
//     confirmOrder: isArabic ? "تأكيد وإرسال الطلب" : "Confirm & Place Order",
//     namePlaceholder: isArabic ? "الاسم الكامل" : "Full Name",
//     phonePlaceholder: isArabic ? "رقم الهاتف / واتساب" : "Phone / WhatsApp",
//     addressPlaceholder: isArabic
//       ? "المدينة، الحي، والشارع بالتفصيل"
//       : "City, district, and street address",
//     codLabel: isArabic ? "الدفع عند الاستلام" : "Cash on Delivery",
//     cardLabel: isArabic ? "بطاقة / تحويل إلكتروني" : "Card / Transfer",
//     requiredFieldsError: isArabic
//       ? "من فضلكِ أدخلي الاسم ورقم الهاتف وعنوان التوصيل لإتمام الطلب."
//       : "Please enter your name, phone number, and delivery address.",
//     orderSuccessTitle: isArabic
//       ? "تم تأكيد طلبكِ بنجاح!"
//       : "Your Order Is Confirmed!",
//     orderSuccessDesc: isArabic
//       ? "سنتواصل معكِ قريباً لتأكيد شحن وتوصيل طلبكِ."
//       : "We will contact you shortly to confirm dispatch and delivery.",
//     orderNumberLabel: isArabic ? "رقم الطلب:" : "Order #:",
//     continueShopping: isArabic ? "متابعة التسوق" : "Continue Shopping",
//     currency: isArabic ? "ر.س" : "SAR",
//     pageOf: (page: number, pages: number) =>
//       isArabic ? `صفحة ${page} من ${pages}` : `Page ${page} of ${pages}`,
//     prev: isArabic ? "السابق" : "Prev",
//     next: isArabic ? "التالي" : "Next",
//     noResultsTitle: isArabic
//       ? "لا توجد منتجات مطابقة لبحثكِ"
//       : "No matching products found",
//     noResultsDesc: isArabic
//       ? "جرّبي تغيير كلمة البحث أو اختيار فئة أخرى من القائمة."
//       : "Try clearing your search query or choosing another category.",
//     resetFilters: isArabic ? "إعادة ضبط الفلاتر" : "Reset Filters",
//     categoriesCount: (n: number) => (isArabic ? `${n} فئة` : `${n} categories`),
//   };

//   const categoryMap = useMemo(() => {
//     const map: Record<string, (typeof CATEGORIES)[number]> = {};
//     for (const cat of CATEGORIES) {
//       map[cat.id] = cat;
//     }
//     return map;
//   }, []);

//   const categoryCounts = useMemo(() => {
//     const counts: Record<string, number> = {};
//     for (const cat of CATEGORIES) {
//       counts[cat.id] = 0;
//     }
//     for (const item of RAW_CATALOG as ProductItem[]) {
//       for (const cId of item.categories) {
//         if (counts[cId] !== undefined) {
//           counts[cId] += 1;
//         }
//       }
//     }
//     return counts;
//   }, []);

//   const groupedCategories = useMemo(() => {
//     const groups: { groupLabel: string; items: typeof CATEGORIES }[] = [];
//     const seen = new Map<string, { groupLabel: string; items: typeof CATEGORIES }>();
//     for (const cat of CATEGORIES) {
//       const key = isArabic ? cat.groupAr : cat.groupEn;
//       if (!seen.has(key)) {
//         const groupObj = { groupLabel: key, items: [] as typeof CATEGORIES };
//         seen.set(key, groupObj);
//         groups.push(groupObj);
//       }
//       seen.get(key)!.items.push(cat);
//     }
//     return groups;
//   }, [isArabic]);

//   const filteredProducts = useMemo(() => {
//     const q = searchQuery.trim().toLowerCase();

//     const list = (RAW_CATALOG as ProductItem[]).filter((item) => {
//       const matchesCat =
//         selectedCategory === "all-beauty" ||
//         item.categories.includes(selectedCategory);
//       if (!matchesCat) return false;

//       if (!q) return true;
//       const haystack = [
//         item.nameAr,
//         item.nameEn,
//         item.typeAr,
//         item.typeEn,
//         item.shadeAr,
//         item.shadeEn,
//         item.descAr,
//         item.descEn,
//         ...item.categories.map((id) => {
//           const c = categoryMap[id];
//           return c ? `${c.ar} ${c.en}` : "";
//         }),
//       ]
//         .join(" ")
//         .toLowerCase();

//       return haystack.includes(q);
//     });

//     const sorted = [...list];
//     if (sortBy === "price-asc") {
//       sorted.sort((a, b) => a.price - b.price);
//     } else if (sortBy === "price-desc") {
//       sorted.sort((a, b) => b.price - a.price);
//     } else if (sortBy === "name") {
//       sorted.sort((a, b) => {
//         const nA = isArabic ? a.nameAr : a.nameEn;
//         const nB = isArabic ? b.nameAr : b.nameEn;
//         return nA.localeCompare(nB, isArabic ? "ar" : "en");
//       });
//     }
//     return sorted;
//   }, [selectedCategory, searchQuery, sortBy, isArabic, categoryMap]);

//   const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
//   const safePage = Math.min(currentPage, totalPages);

//   const paginatedProducts = useMemo(() => {
//     const start = (safePage - 1) * PAGE_SIZE;
//     return filteredProducts.slice(start, start + PAGE_SIZE);
//   }, [filteredProducts, safePage]);

//   const handleSelectCategory = (catId: string) => {
//     setSelectedCategory(catId);
//     setCurrentPage(1);
//   };

//   const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setSearchQuery(e.target.value);
//     setCurrentPage(1);
//   };

//   const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     setSortBy(e.target.value);
//     setCurrentPage(1);
//   };

//   const toggleFavorite = (id: string) => {
//     setFavorites((prev) =>
//       prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
//     );
//   };

//   const addToCart = (product: ProductItem, openDrawer = false) => {
//     setCheckoutStep("bag");
//     setFormError("");
//     setCart((prev) => {
//       const existing = prev.find((entry) => entry.product.id === product.id);
//       if (existing) {
//         return prev.map((entry) =>
//           entry.product.id === product.id
//             ? { ...entry, qty: entry.qty + 1 }
//             : entry
//         );
//       }
//       return [...prev, { product, qty: 1 }];
//     });
//     if (openDrawer) {
//       setIsCartOpen(true);
//     }
//   };

//   const updateQty = (id: string, delta: number) => {
//     setCart((prev) =>
//       prev
//         .map((entry) =>
//           entry.product.id === id ? { ...entry, qty: entry.qty + delta } : entry
//         )
//         .filter((entry) => entry.qty > 0)
//     );
//   };

//   const removeFromCart = (id: string) => {
//     setCart((prev) => prev.filter((entry) => entry.product.id !== id));
//   };

//   const cartCount = useMemo(
//     () => cart.reduce((sum, entry) => sum + entry.qty, 0),
//     [cart]
//   );

//   const cartSubtotal = useMemo(
//     () => cart.reduce((sum, entry) => sum + entry.product.price * entry.qty, 0),
//     [cart]
//   );

//   const handleConfirmOrder = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!customerName.trim() || !phone.trim() || !address.trim()) {
//       setFormError(t.requiredFieldsError);
//       return;
//     }

//     const orderSummary: OrderSummary = {
//       orderNumber: `ORV-${Math.floor(100000 + Math.random() * 900000)}`,
//       customerName: customerName.trim(),
//       phone: phone.trim(),
//       address: address.trim(),
//       paymentMethod,
//       total: cartSubtotal,
//       itemsCount: cartCount,
//     };

//     setLastOrder(orderSummary);
//     setCart([]);
//     setFormError("");
//     setCheckoutStep("success");
//   };

//   const activeCategoryObj = categoryMap[selectedCategory] || CATEGORIES[0];

//   return (
//     <section
//       dir={isArabic ? "rtl" : "ltr"}
//       lang={language}
//       className="min-h-screen bg-[#F1F4F2] text-[#071A2F] transition-colors duration-500 selection:bg-emerald-500/25 selection:text-emerald-800 dark:bg-[#030906] dark:text-white dark:selection:bg-emerald-500/30 dark:selection:text-emerald-200"
//     >
//       {/* Top Bar */}
//       <header className="sticky top-0 z-30 border-b border-emerald-900/10 bg-white/85 backdrop-blur-xl transition-colors duration-300 dark:border-emerald-500/15 dark:bg-[#06110C]/90">
//         <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 py-4 md:px-10">
//           <div className="flex items-center gap-3.5">
//             <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/15 to-teal-500/10 text-emerald-700 shadow-sm dark:border-emerald-400/25 dark:text-emerald-400">
//               <Crown className="h-5 w-5" />
//             </div>
//             <div>
//               <div className="flex items-center gap-2.5">
//                 <h1 className="text-lg font-black tracking-tight text-[#071A2F] dark:text-white sm:text-xl">
//                   {t.brand}
//                 </h1>
//                 <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:border-emerald-400/25 dark:text-emerald-400">
//                   {t.categoriesCount(CATEGORIES.length)}
//                 </span>
//               </div>
//               <p className="text-xs text-slate-600 dark:text-slate-300">
//                 {t.tagline}
//               </p>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={() => {
//               if (checkoutStep === "success") {
//                 setCheckoutStep("bag");
//               }
//               setIsCartOpen(true);
//             }}
//             className="relative inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 px-5 py-2.5 text-xs font-bold text-white shadow-[0_10px_25px_rgba(16,185,129,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(16,185,129,0.38)]"
//           >
//             <ShoppingBag className="h-4 w-4" />
//             <span>{t.bagTitle}</span>
//             <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-black text-emerald-800">
//               {cartCount}
//             </span>
//           </button>
//         </div>

//         {/* Search & Sort Bar */}
//         <div className="border-t border-emerald-900/10 bg-[#F1F4F2]/75 dark:border-emerald-500/10 dark:bg-[#040B08]/80">
//           <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-5 py-3 sm:flex-row sm:items-center sm:justify-between md:px-10">
//             <div className="relative flex-1">
//               <Search
//                 className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 ${
//                   isArabic ? "right-3.5" : "left-3.5"
//                 }`}
//               />
//               <input
//                 type="text"
//                 value={searchQuery}
//                 onChange={handleSearchChange}
//                 placeholder={t.searchPlaceholder}
//                 className={`w-full rounded-xl border border-emerald-900/15 bg-white py-2.5 text-sm text-[#071A2F] placeholder-slate-400 outline-none transition focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#071810] dark:text-white dark:placeholder-slate-400 dark:focus:border-emerald-400 ${
//                   isArabic ? "pr-10 pl-9" : "pl-10 pr-9"
//                 }`}
//               />
//               {searchQuery && (
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setSearchQuery("");
//                     setCurrentPage(1);
//                   }}
//                   aria-label="Clear search"
//                   className={`absolute top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white ${
//                     isArabic ? "left-3" : "right-3"
//                   }`}
//                 >
//                   <X className="h-4 w-4" />
//                 </button>
//               )}
//             </div>

//             <div className="flex items-center gap-2">
//               <SlidersHorizontal className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
//               <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
//                 {t.sortLabel}
//               </span>
//               <select
//                 value={sortBy}
//                 onChange={handleSortChange}
//                 className="rounded-xl border border-emerald-900/15 bg-white px-3 py-2 text-xs font-medium text-[#071A2F] outline-none transition focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#071810] dark:text-white dark:focus:border-emerald-400"
//               >
//                 <option value="featured">{t.sortFeatured}</option>
//                 <option value="price-asc">{t.sortPriceAsc}</option>
//                 <option value="price-desc">{t.sortPriceDesc}</option>
//                 <option value="name">{t.sortName}</option>
//               </select>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Main Content */}
//       <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-5 py-8 md:px-10 lg:grid-cols-12">
//         {/* Sidebar Categories */}
//         <aside className="lg:col-span-3">
//           <div className="rounded-2xl border border-emerald-900/10 bg-white/90 p-4 shadow-sm backdrop-blur-md dark:border-emerald-500/20 dark:bg-[#071810]/90 lg:sticky lg:top-36 lg:max-h-[calc(100vh-10.5rem)] lg:overflow-y-auto">
//             <div className="mb-3 flex items-center justify-between border-b border-emerald-900/10 pb-3 dark:border-emerald-500/15">
//               <div className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
//                 <Layers className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
//                 <span>{t.allCategories}</span>
//               </div>
//               {selectedCategory !== "all-beauty" && (
//                 <button
//                   type="button"
//                   onClick={() => handleSelectCategory("all-beauty")}
//                   className="text-[11px] font-bold text-emerald-700 hover:underline dark:text-emerald-400"
//                 >
//                   {isArabic ? "الكل" : "All"}
//                 </button>
//               )}
//             </div>

//             <div className="space-y-4">
//               {groupedCategories.map((group) => (
//                 <div key={group.groupLabel}>
//                   <div className="mb-1.5 px-2 text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
//                     {group.groupLabel}
//                   </div>
//                   <div className="space-y-1">
//                     {group.items.map((cat) => {
//                       const active = selectedCategory === cat.id;
//                       return (
//                         <button
//                           key={cat.id}
//                           type="button"
//                           onClick={() => handleSelectCategory(cat.id)}
//                           className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs transition ${
//                             active
//                               ? "border border-emerald-500/40 bg-emerald-500/15 font-bold text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-500/20 dark:text-emerald-300"
//                               : "border border-transparent text-slate-700 hover:bg-emerald-500/10 hover:text-emerald-900 dark:text-slate-300 dark:hover:bg-emerald-950/60 dark:hover:text-white"
//                           }`}
//                         >
//                           <span className="truncate text-start">
//                             {isArabic ? cat.ar : cat.en}
//                           </span>
//                           <span
//                             className={`ms-2 rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
//                               active
//                                 ? "bg-emerald-600/20 text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-300"
//                                 : "bg-slate-200/80 text-slate-600 dark:bg-[#0B2419] dark:text-slate-400"
//                             }`}
//                           >
//                             {categoryCounts[cat.id] ?? 0}
//                           </span>
//                         </button>
//                       );
//                     })}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </aside>

//         {/* Product Grid & Pagination */}
//         <main className="lg:col-span-9">
//           <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-900/10 bg-white/90 px-5 py-4 shadow-sm backdrop-blur-md dark:border-emerald-500/20 dark:bg-[#071810]/90">
//             <div className="flex items-center gap-2.5">
//               <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
//               <h2 className="text-base font-black text-[#071A2F] dark:text-white">
//                 {isArabic ? activeCategoryObj.ar : activeCategoryObj.en}
//               </h2>
//             </div>
//             <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
//               {t.resultsCount(filteredProducts.length, RAW_CATALOG.length)}
//             </p>
//           </div>

//           {paginatedProducts.length === 0 ? (
//             <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-600/30 bg-white/70 px-6 py-16 text-center dark:border-emerald-500/25 dark:bg-[#071810]/70">
//               <Sparkles className="mb-3 h-8 w-8 text-emerald-600 dark:text-emerald-400" />
//               <h3 className="text-base font-bold text-[#071A2F] dark:text-white">
//                 {t.noResultsTitle}
//               </h3>
//               <p className="mt-1 max-w-md text-xs text-slate-600 dark:text-slate-300">
//                 {t.noResultsDesc}
//               </p>
//               <button
//                 type="button"
//                 onClick={() => {
//                   setSearchQuery("");
//                   setSelectedCategory("all-beauty");
//                   setSortBy("featured");
//                   setCurrentPage(1);
//                 }}
//                 className="mt-4 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 px-5 py-2.5 text-xs font-bold text-white shadow-md transition hover:-translate-y-0.5"
//               >
//                 {t.resetFilters}
//               </button>
//             </div>
//           ) : (
//             <>
//               <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
//                 {paginatedProducts.map((product) => {
//                   const isFav = favorites.includes(product.id);
//                   const cartEntry = cart.find((e) => e.product.id === product.id);
//                   const title = isArabic ? product.nameAr : product.nameEn;
//                   const typeLabel = isArabic ? product.typeAr : product.typeEn;
//                   const shadeLabel = isArabic ? product.shadeAr : product.shadeEn;
//                   const descLabel = isArabic ? product.descAr : product.descEn;

//                   return (
//                     <article
//                       key={product.id}
//                       className="group flex flex-col justify-between rounded-2xl border border-emerald-900/10 bg-white/95 p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-md dark:border-emerald-500/20 dark:bg-[#071810]/95 dark:hover:border-emerald-400/50 dark:hover:shadow-[0_0_30px_rgba(16,185,129,0.1)]"
//                     >
//                       <div>
//                         {/* Swatch Header */}
//                         <div className="mb-4 flex items-center justify-between gap-2 rounded-xl border border-emerald-900/10 bg-[#F1F4F2] p-3 dark:border-emerald-500/15 dark:bg-[#040D09]">
//                           <div className="flex items-center gap-3">
//                             <span
//                               className="h-9 w-9 shrink-0 rounded-full border border-black/15 shadow-inner dark:border-white/20"
//                               style={{ backgroundColor: product.accent }}
//                             />
//                             <div className="min-w-0">
//                               <div className="truncate text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
//                                 {typeLabel}
//                               </div>
//                               <div className="truncate text-xs text-slate-600 dark:text-slate-300">
//                                 {t.shade}: {shadeLabel}
//                               </div>
//                             </div>
//                           </div>

//                           <div className="flex items-center gap-1">
//                             <button
//                               type="button"
//                               onClick={() => setActiveProduct(product)}
//                               title={t.quickView}
//                               className="rounded-lg p-1.5 text-slate-500 transition hover:bg-emerald-500/15 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-300"
//                             >
//                               <Eye className="h-4 w-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() => toggleFavorite(product.id)}
//                               title={t.favorite}
//                               className={`rounded-lg p-1.5 transition hover:bg-emerald-500/15 ${
//                                 isFav
//                                   ? "text-rose-500"
//                                   : "text-slate-500 hover:text-rose-500 dark:text-slate-400"
//                               }`}
//                             >
//                               <Heart
//                                 className="h-4 w-4"
//                                 fill={isFav ? "currentColor" : "none"}
//                               />
//                             </button>
//                           </div>
//                         </div>

//                         <h3 className="text-sm font-black text-[#071A2F] transition-colors group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300">
//                           {title}
//                         </h3>
//                         <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
//                           {descLabel}
//                         </p>
//                       </div>

//                       <div className="mt-4 flex items-center justify-between gap-2 border-t border-emerald-900/10 pt-3.5 dark:border-emerald-500/15">
//                         <div className="text-sm font-black text-emerald-700 dark:text-emerald-400">
//                           {product.price}{" "}
//                           <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
//                             {t.currency}
//                           </span>
//                         </div>

//                         {cartEntry ? (
//                           <div className="flex items-center gap-1.5">
//                             <div className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2 py-1 text-xs font-bold text-emerald-800 dark:text-emerald-300">
//                               <button
//                                 type="button"
//                                 onClick={() => updateQty(product.id, -1)}
//                                 className="rounded-full p-0.5 hover:bg-emerald-500/20"
//                                 aria-label="Decrease quantity"
//                               >
//                                 <Minus className="h-3 w-3" />
//                               </button>
//                               <span className="min-w-4 text-center">
//                                 {cartEntry.qty}
//                               </span>
//                               <button
//                                 type="button"
//                                 onClick={() => updateQty(product.id, 1)}
//                                 className="rounded-full p-0.5 hover:bg-emerald-500/20"
//                                 aria-label="Increase quantity"
//                               >
//                                 <Plus className="h-3 w-3" />
//                               </button>
//                             </div>

//                             <button
//                               type="button"
//                               onClick={() => {
//                                 setCheckoutStep("form");
//                                 setIsCartOpen(true);
//                               }}
//                               className="rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 px-3 py-1.5 text-[11px] font-bold text-white shadow-sm transition hover:opacity-95"
//                             >
//                               {t.buyNow}
//                             </button>
//                           </div>
//                         ) : (
//                           <button
//                             type="button"
//                             onClick={() => addToCart(product, false)}
//                             className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:opacity-95"
//                           >
//                             <Plus className="h-3.5 w-3.5" />
//                             <span>{t.addToBag}</span>
//                           </button>
//                         )}
//                       </div>
//                     </article>
//                   );
//                 })}
//               </div>

//               {/* Pagination */}
//               {totalPages > 1 && (
//                 <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-900/10 bg-white/90 px-5 py-3.5 shadow-sm dark:border-emerald-500/20 dark:bg-[#071810]/90">
//                   <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
//                     {t.pageOf(safePage, totalPages)}
//                   </span>

//                   <div className="flex items-center gap-2">
//                     <button
//                       type="button"
//                       disabled={safePage <= 1}
//                       onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
//                       className="inline-flex items-center gap-1 rounded-xl border border-emerald-900/15 bg-[#F1F4F2] px-3.5 py-1.5 text-xs font-semibold text-[#071A2F] transition hover:border-emerald-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-emerald-500/20 dark:bg-[#040D09] dark:text-white"
//                     >
//                       {isArabic ? (
//                         <ChevronRight className="h-4 w-4" />
//                       ) : (
//                         <ChevronLeft className="h-4 w-4" />
//                       )}
//                       <span>{t.prev}</span>
//                     </button>

//                     <button
//                       type="button"
//                       disabled={safePage >= totalPages}
//                       onClick={() =>
//                         setCurrentPage((p) => Math.min(totalPages, p + 1))
//                       }
//                       className="inline-flex items-center gap-1 rounded-xl border border-emerald-900/15 bg-[#F1F4F2] px-3.5 py-1.5 text-xs font-semibold text-[#071A2F] transition hover:border-emerald-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-emerald-500/20 dark:bg-[#040D09] dark:text-white"
//                     >
//                       <span>{t.next}</span>
//                       {isArabic ? (
//                         <ChevronLeft className="h-4 w-4" />
//                       ) : (
//                         <ChevronRight className="h-4 w-4" />
//                       )}
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </>
//           )}
//         </main>
//       </div>

//       {/* Quick View Modal */}
//       {activeProduct && (
//         <div
//           className="fixed inset-0 z-40 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
//           onClick={() => setActiveProduct(null)}
//         >
//           <div
//             className="w-full max-w-lg rounded-3xl border border-emerald-500/25 bg-white p-6 text-[#071A2F] shadow-2xl dark:border-emerald-400/25 dark:bg-[#071810] dark:text-white"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex items-start justify-between gap-4 border-b border-emerald-900/10 pb-4 dark:border-emerald-500/15">
//               <div className="flex items-center gap-3">
//                 <span
//                   className="h-11 w-11 rounded-full border border-black/15 dark:border-white/20"
//                   style={{ backgroundColor: activeProduct.accent }}
//                 />
//                 <div>
//                   <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
//                     {isArabic ? activeProduct.typeAr : activeProduct.typeEn}
//                   </div>
//                   <h3 className="text-base font-black">
//                     {isArabic ? activeProduct.nameAr : activeProduct.nameEn}
//                   </h3>
//                 </div>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setActiveProduct(null)}
//                 className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-emerald-950/70 dark:hover:text-white"
//               >
//                 <X className="h-4 w-4" />
//               </button>
//             </div>

//             <div className="mt-4 space-y-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
//               <p>{isArabic ? activeProduct.descAr : activeProduct.descEn}</p>
//               <div className="flex flex-wrap gap-2 pt-1">
//                 <span className="rounded-lg border border-emerald-900/10 bg-[#F1F4F2] px-3 py-1.5 text-slate-700 dark:border-emerald-500/15 dark:bg-[#040D09] dark:text-slate-200">
//                   {t.shade}:{" "}
//                   <strong className="text-emerald-700 dark:text-emerald-400">
//                     {isArabic ? activeProduct.shadeAr : activeProduct.shadeEn}
//                   </strong>
//                 </span>
//                 <span className="rounded-lg border border-emerald-900/10 bg-[#F1F4F2] px-3 py-1.5 font-black text-emerald-700 dark:border-emerald-500/15 dark:bg-[#040D09] dark:text-emerald-400">
//                   {activeProduct.price} {t.currency}
//                 </span>
//               </div>
//             </div>

//             <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-emerald-900/10 pt-4 dark:border-emerald-500/15">
//               <button
//                 type="button"
//                 onClick={() => toggleFavorite(activeProduct.id)}
//                 className="inline-flex items-center gap-1.5 rounded-full border border-emerald-900/15 bg-white px-4 py-2 text-xs font-bold text-slate-700 transition hover:border-rose-400 dark:border-emerald-500/25 dark:bg-[#040D09] dark:text-slate-200"
//               >
//                 <Heart
//                   className={`h-4 w-4 ${
//                     favorites.includes(activeProduct.id)
//                       ? "text-rose-500"
//                       : "text-slate-400"
//                   }`}
//                   fill={
//                     favorites.includes(activeProduct.id)
//                       ? "currentColor"
//                       : "none"
//                   }
//                 />
//                 <span>{t.favorite}</span>
//               </button>
//               <button
//                 type="button"
//                 onClick={() => {
//                   addToCart(activeProduct, false);
//                   setActiveProduct(null);
//                 }}
//                 className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-bold text-emerald-800 transition hover:bg-emerald-500/20 dark:text-emerald-300"
//               >
//                 <Plus className="h-4 w-4" />
//                 <span>{t.addToBag}</span>
//               </button>
//               <button
//                 type="button"
//                 onClick={() => {
//                   addToCart(activeProduct, true);
//                   setCheckoutStep("form");
//                   setActiveProduct(null);
//                 }}
//                 className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 px-5 py-2 text-xs font-bold text-white shadow-md transition hover:opacity-95"
//               >
//                 <ShoppingBag className="h-4 w-4" />
//                 <span>{t.buyNow}</span>
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Purchase Bag & Checkout Drawer */}
//       {isCartOpen && (
//         <div
//           className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm"
//           onClick={() => setIsCartOpen(false)}
//         >
//           <div
//             className="flex h-full w-full max-w-md flex-col justify-between border-s border-emerald-900/15 bg-white p-5 text-[#071A2F] shadow-2xl dark:border-emerald-500/20 dark:bg-[#071810] dark:text-white"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex min-h-0 flex-1 flex-col">
//               {/* Drawer Header */}
//               <div className="flex items-center justify-between border-b border-emerald-900/10 pb-4 dark:border-emerald-500/15">
//                 <div className="flex items-center gap-2 text-base font-black text-emerald-800 dark:text-emerald-300">
//                   <ShoppingBag className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
//                   <span>
//                     {checkoutStep === "form" ? t.checkoutTitle : t.bagTitle}
//                   </span>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => setIsCartOpen(false)}
//                   className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-emerald-950/70 dark:hover:text-white"
//                 >
//                   <X className="h-4 w-4" />
//                 </button>
//               </div>

//               {/* Step 1: Bag Items */}
//               {checkoutStep === "bag" && (
//                 <div className="mt-4 flex-1 space-y-3 overflow-y-auto pe-1">
//                   {cart.length === 0 ? (
//                     <p className="py-14 text-center text-xs text-slate-500 dark:text-slate-400">
//                       {t.emptyBag}
//                     </p>
//                   ) : (
//                     cart.map(({ product, qty }) => (
//                       <div
//                         key={product.id}
//                         className="flex items-center justify-between gap-3 rounded-xl border border-emerald-900/10 bg-[#F1F4F2] p-3 dark:border-emerald-500/15 dark:bg-[#040D09]"
//                       >
//                         <div className="flex min-w-0 items-center gap-3">
//                           <span
//                             className="h-8 w-8 shrink-0 rounded-full border border-black/15 dark:border-white/20"
//                             style={{ backgroundColor: product.accent }}
//                           />
//                           <div className="min-w-0">
//                             <div className="truncate text-xs font-bold">
//                               {isArabic ? product.nameAr : product.nameEn}
//                             </div>
//                             <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
//                               {product.price * qty} {t.currency}
//                             </div>
//                           </div>
//                         </div>

//                         <div className="flex items-center gap-1.5">
//                           <button
//                             type="button"
//                             onClick={() => updateQty(product.id, -1)}
//                             className="rounded-lg border border-emerald-900/15 bg-white p-1 text-slate-700 hover:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#071810] dark:text-slate-200"
//                           >
//                             <Minus className="h-3.5 w-3.5" />
//                           </button>
//                           <span className="min-w-5 text-center text-xs font-bold">
//                             {qty}
//                           </span>
//                           <button
//                             type="button"
//                             onClick={() => updateQty(product.id, 1)}
//                             className="rounded-lg border border-emerald-900/15 bg-white p-1 text-slate-700 hover:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#071810] dark:text-slate-200"
//                           >
//                             <Plus className="h-3.5 w-3.5" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => removeFromCart(product.id)}
//                             className="ms-1 rounded-lg p-1 text-slate-400 hover:bg-rose-500/10 hover:text-rose-500"
//                           >
//                             <Trash2 className="h-3.5 w-3.5" />
//                           </button>
//                         </div>
//                       </div>
//                     ))
//                   )}
//                 </div>
//               )}

//               {/* Step 2: Checkout Form */}
//               {checkoutStep === "form" && (
//                 <form
//                   id="beauty-checkout-form"
//                   onSubmit={handleConfirmOrder}
//                   className="mt-4 flex-1 space-y-3.5 overflow-y-auto pe-1"
//                 >
//                   {formError && (
//                     <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs font-semibold text-rose-700 dark:text-rose-300">
//                       {formError}
//                     </div>
//                   )}

//                   <div>
//                     <label className="mb-1 flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
//                       <User className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
//                       <span>{t.namePlaceholder}</span>
//                     </label>
//                     <input
//                       type="text"
//                       value={customerName}
//                       onChange={(e) => setCustomerName(e.target.value)}
//                       placeholder={t.namePlaceholder}
//                       className="w-full rounded-xl border border-emerald-900/15 bg-[#F1F4F2] px-3.5 py-2.5 text-xs text-[#071A2F] outline-none transition focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#040D09] dark:text-white"
//                     />
//                   </div>

//                   <div>
//                     <label className="mb-1 flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
//                       <Phone className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
//                       <span>{t.phonePlaceholder}</span>
//                     </label>
//                     <input
//                       type="tel"
//                       value={phone}
//                       onChange={(e) => setPhone(e.target.value)}
//                       placeholder={t.phonePlaceholder}
//                       className="w-full rounded-xl border border-emerald-900/15 bg-[#F1F4F2] px-3.5 py-2.5 text-xs text-[#071A2F] outline-none transition focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#040D09] dark:text-white"
//                     />
//                   </div>

//                   <div>
//                     <label className="mb-1 flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
//                       <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
//                       <span>{t.addressPlaceholder}</span>
//                     </label>
//                     <textarea
//                       rows={3}
//                       value={address}
//                       onChange={(e) => setAddress(e.target.value)}
//                       placeholder={t.addressPlaceholder}
//                       className="w-full rounded-xl border border-emerald-900/15 bg-[#F1F4F2] px-3.5 py-2.5 text-xs text-[#071A2F] outline-none transition focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#040D09] dark:text-white"
//                     />
//                   </div>

//                   <div className="grid grid-cols-2 gap-2.5 pt-1">
//                     <button
//                       type="button"
//                       onClick={() => setPaymentMethod("cod")}
//                       className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
//                         paymentMethod === "cod"
//                           ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
//                           : "border-emerald-900/15 bg-[#F1F4F2] text-slate-600 dark:border-emerald-500/20 dark:bg-[#040D09] dark:text-slate-300"
//                       }`}
//                     >
//                       <Banknote className="h-4 w-4" />
//                       <span>{t.codLabel}</span>
//                     </button>

//                     <button
//                       type="button"
//                       onClick={() => setPaymentMethod("card")}
//                       className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
//                         paymentMethod === "card"
//                           ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
//                           : "border-emerald-900/15 bg-[#F1F4F2] text-slate-600 dark:border-emerald-500/20 dark:bg-[#040D09] dark:text-slate-300"
//                       }`}
//                     >
//                       <CreditCard className="h-4 w-4" />
//                       <span>{t.cardLabel}</span>
//                     </button>
//                   </div>
//                 </form>
//               )}

//               {/* Step 3: Order Confirmation */}
//               {checkoutStep === "success" && lastOrder && (
//                 <div className="my-auto space-y-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-center">
//                   <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600 dark:text-emerald-400" />
//                   <h3 className="text-base font-black text-emerald-900 dark:text-emerald-200">
//                     {t.orderSuccessTitle}
//                   </h3>
//                   <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
//                     {t.orderSuccessDesc}
//                   </p>
//                   <div className="space-y-1.5 rounded-xl border border-emerald-500/20 bg-white/80 p-3 text-start text-xs dark:bg-[#040D09]/80">
//                     <div>
//                       <span className="text-slate-500 dark:text-slate-400">
//                         {t.orderNumberLabel}{" "}
//                       </span>
//                       <strong className="text-emerald-700 dark:text-emerald-400">
//                         {lastOrder.orderNumber}
//                       </strong>
//                     </div>
//                     <div>
//                       <span className="text-slate-500 dark:text-slate-400">
//                         {isArabic ? "العميلة:" : "Customer:"}{" "}
//                       </span>
//                       <strong className="font-bold">
//                         {lastOrder.customerName}
//                       </strong>
//                     </div>
//                     <div>
//                       <span className="text-slate-500 dark:text-slate-400">
//                         {t.subtotal}:{" "}
//                       </span>
//                       <strong className="text-emerald-700 dark:text-emerald-400">
//                         {lastOrder.total} {t.currency}
//                       </strong>
//                     </div>
//                   </div>
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setCheckoutStep("bag");
//                       setIsCartOpen(false);
//                     }}
//                     className="w-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 py-2.5 text-xs font-bold text-white shadow-md"
//                   >
//                     {t.continueShopping}
//                   </button>
//                 </div>
//               )}
//             </div>

//             {/* Footer Actions */}
//             {checkoutStep === "bag" && cart.length > 0 && (
//               <div className="border-t border-emerald-900/10 pt-4 dark:border-emerald-500/15">
//                 <div className="mb-3 flex items-center justify-between text-sm font-black">
//                   <span className="text-slate-700 dark:text-slate-200">
//                     {t.subtotal}
//                   </span>
//                   <span className="text-emerald-700 dark:text-emerald-400">
//                     {cartSubtotal} {t.currency}
//                   </span>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => setCheckoutStep("form")}
//                   className="w-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 py-3 text-xs font-bold text-white shadow-md transition hover:opacity-95"
//                 >
//                   {t.continueToCheckout}
//                 </button>
//               </div>
//             )}

//             {checkoutStep === "form" && (
//               <div className="border-t border-emerald-900/10 pt-4 dark:border-emerald-500/15">
//                 <div className="mb-3 flex items-center justify-between text-sm font-black">
//                   <span className="text-slate-700 dark:text-slate-200">
//                     {t.subtotal}
//                   </span>
//                   <span className="text-emerald-700 dark:text-emerald-400">
//                     {cartSubtotal} {t.currency}
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <button
//                     type="button"
//                     onClick={() => setCheckoutStep("bag")}
//                     className="inline-flex items-center justify-center gap-1 rounded-full border border-emerald-900/15 bg-[#F1F4F2] px-4 py-3 text-xs font-bold text-slate-700 dark:border-emerald-500/20 dark:bg-[#040D09] dark:text-slate-200"
//                   >
//                     <ArrowRight
//                       className={`h-3.5 w-3.5 ${isArabic ? "" : "rotate-180"}`}
//                     />
//                     <span>{t.backToBag}</span>
//                   </button>
//                   <button
//                     type="submit"
//                     form="beauty-checkout-form"
//                     className="flex-1 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 py-3 text-xs font-bold text-white shadow-md transition hover:opacity-95"
//                   >
//                     {t.confirmOrder}
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       )}
//     </section>
//   );
// }



"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  ShoppingBag,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
  Plus,
  Minus,
  Trash2,
  Layers,
  Eye,
  Heart,
  Crown,
  SlidersHorizontal,
  MapPin,
  Phone,
  User,
  CreditCard,
  Banknote,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import { useLanguage } from "@/app/context/LanguageContext";
import { CATEGORIES, RAW_CATALOG } from "./data/cosmeticsToolsData";

const PAGE_SIZE = 12;
const CART_STORAGE_KEY = "orvelia_beauty_cart_v1";
const FAV_STORAGE_KEY = "orvelia_beauty_fav_v1";

export interface ProductItem {
  id: string;
  categories: string[];
  typeAr: string;
  typeEn: string;
  shadeAr: string;
  shadeEn: string;
  nameAr: string;
  nameEn: string;
  descAr: string;
  descEn: string;
  price: number;
  accent: string;
}

export interface CartEntry {
  product: ProductItem;
  qty: number;
}

interface OrderSummary {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: "cod" | "card";
  total: number;
  itemsCount: number;
}

interface BeautyCatalogProps {
  initialCategory: string;
}

export default function BeautyCatalog({
  initialCategory,
}: BeautyCatalogProps) {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  // القسم المختار يأتي من رابط الصفحة
  const [selectedCategory, setSelectedCategory] =
    useState<string>(initialCategory);

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const [favorites, setFavorites] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];

    try {
      const saved = window.localStorage.getItem(FAV_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [cart, setCart] = useState<CartEntry[]>(() => {
    if (typeof window === "undefined") return [];

    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartEntry[]) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  const [checkoutStep, setCheckoutStep] = useState<
    "bag" | "form" | "success"
  >("bag");

  const [activeProduct, setActiveProduct] =
    useState<ProductItem | null>(null);

  // Checkout form fields
  const [customerName, setCustomerName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [address, setAddress] = useState<string>("");

  const [paymentMethod, setPaymentMethod] =
    useState<"cod" | "card">("cod");

  const [formError, setFormError] = useState<string>("");

  const [lastOrder, setLastOrder] =
    useState<OrderSummary | null>(null);

  // مزامنة القسم المختار مع رابط الصفحة
  useEffect(() => {
    setSelectedCategory(initialCategory);
    setCurrentPage(1);
    setSearchQuery("");
    setSortBy("featured");
  }, [initialCategory]);

  // حفظ حقيبة الشراء
  useEffect(() => {
    try {
      window.localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cart)
      );
    } catch {
      // تجاهل أخطاء مساحة التخزين
    }
  }, [cart]);

  // حفظ المفضلة
  useEffect(() => {
    try {
      window.localStorage.setItem(
        FAV_STORAGE_KEY,
        JSON.stringify(favorites)
      );
    } catch {
      // تجاهل أخطاء مساحة التخزين
    }
  }, [favorites]);

  const t = {
    brand: isArabic ? "أورفيليا بيوتي" : "ORVELIA BEAUTY",

    tagline: isArabic
      ? "كتالوج تجميل متكامل للعيون، الحواجب، الشفاه، البشرة، الأظافر، الشعر والإكسسوارات"
      : "Complete beauty catalog across eyes, brows, lips, complexion, nails, hair & accessories",

    searchPlaceholder: isArabic
      ? "ابحثي بالاسم، النوع، الدرجة، أو الوصف..."
      : "Search by name, type, shade, or description...",

    sortLabel: isArabic ? "الترتيب:" : "Sort:",

    sortFeatured: isArabic ? "المميزة" : "Featured",

    sortPriceAsc: isArabic
      ? "السعر: الأقل إلى الأعلى"
      : "Price: Low to High",

    sortPriceDesc: isArabic
      ? "السعر: الأعلى إلى الأقل"
      : "Price: High to Low",

    sortName: isArabic ? "الاسم أبجدياً" : "Name A–Z",

    allCategories: isArabic ? "كل الفئات" : "All Categories",

    resultsCount: (count: number, total: number) =>
      isArabic
        ? `عرض ${count} من أصل ${total} منتج`
        : `Showing ${count} of ${total} products`,

    shade: isArabic ? "الدرجة" : "Shade",

    addToBag: isArabic ? "أضيفي للشراء" : "Add to Buy",

    added: isArabic ? "في الحقيبة" : "In Bag",

    buyNow: isArabic ? "اشتري الآن" : "Buy Now",

    quickView: isArabic ? "معاينة سريعة" : "Quick View",

    favorite: isArabic ? "المفضلة" : "Favorite",

    bagTitle: isArabic ? "حقيبة الشراء" : "Purchase Bag",

    checkoutTitle: isArabic
      ? "بيانات التوصيل والطلب"
      : "Delivery & Checkout",

    emptyBag: isArabic
      ? "حقيبة الشراء فارغة حالياً. اختاري أي منتج يعجبكِ لإضافته."
      : "Your purchase bag is empty. Add any item you like to buy.",

    subtotal: isArabic ? "الإجمالي المستحق" : "Total Due",

    continueToCheckout: isArabic
      ? "متابعة لإتمام الشراء"
      : "Continue to Checkout",

    backToBag: isArabic ? "العودة للحقيبة" : "Back to Bag",

    confirmOrder: isArabic
      ? "تأكيد وإرسال الطلب"
      : "Confirm & Place Order",

    namePlaceholder: isArabic ? "الاسم الكامل" : "Full Name",

    phonePlaceholder: isArabic
      ? "رقم الهاتف / واتساب"
      : "Phone / WhatsApp",

    addressPlaceholder: isArabic
      ? "المدينة، الحي، والشارع بالتفصيل"
      : "City, district, and street address",

    codLabel: isArabic ? "الدفع عند الاستلام" : "Cash on Delivery",

    cardLabel: isArabic
      ? "بطاقة / تحويل إلكتروني"
      : "Card / Transfer",

    requiredFieldsError: isArabic
      ? "من فضلكِ أدخلي الاسم ورقم الهاتف وعنوان التوصيل لإتمام الطلب."
      : "Please enter your name, phone number, and delivery address.",

    orderSuccessTitle: isArabic
      ? "تم تأكيد طلبكِ بنجاح!"
      : "Your Order Is Confirmed!",

    orderSuccessDesc: isArabic
      ? "سنتواصل معكِ قريباً لتأكيد شحن وتوصيل طلبكِ."
      : "We will contact you shortly to confirm dispatch and delivery.",

    orderNumberLabel: isArabic ? "رقم الطلب:" : "Order #:",

    continueShopping: isArabic
      ? "متابعة التسوق"
      : "Continue Shopping",

    currency: isArabic ? "ر.س" : "SAR",

    pageOf: (page: number, pages: number) =>
      isArabic
        ? `صفحة ${page} من ${pages}`
        : `Page ${page} of ${pages}`,

    prev: isArabic ? "السابق" : "Prev",

    next: isArabic ? "التالي" : "Next",

    noResultsTitle: isArabic
      ? "لا توجد منتجات مطابقة لبحثكِ"
      : "No matching products found",

    noResultsDesc: isArabic
      ? "جرّبي تغيير كلمة البحث أو اختيار فئة أخرى من القائمة."
      : "Try clearing your search query or choosing another category.",

    resetFilters: isArabic
      ? "إعادة ضبط الفلاتر"
      : "Reset Filters",

    categoriesCount: (n: number) =>
      isArabic ? `${n} فئة` : `${n} categories`,
  };

  // خريطة الأقسام
  const categoryMap = useMemo(() => {
    const map: Record<string, (typeof CATEGORIES)[number]> = {};

    for (const cat of CATEGORIES) {
      map[cat.id] = cat;
    }

    return map;
  }, []);

  // حساب عدد المنتجات في كل قسم
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};

    for (const cat of CATEGORIES) {
      counts[cat.id] = 0;
    }

    for (const item of RAW_CATALOG as ProductItem[]) {
      for (const cId of item.categories) {
        if (counts[cId] !== undefined) {
          counts[cId] += 1;
        }
      }
    }

    return counts;
  }, []);

  // تجميع الأقسام
  const groupedCategories = useMemo(() => {
    const groups: {
      groupLabel: string;
      items: typeof CATEGORIES;
    }[] = [];

    const seen = new Map<
      string,
      {
        groupLabel: string;
        items: typeof CATEGORIES;
      }
    >();

    for (const cat of CATEGORIES) {
      const key = isArabic ? cat.groupAr : cat.groupEn;

      if (!seen.has(key)) {
        const groupObj = {
          groupLabel: key,
          items: [] as typeof CATEGORIES,
        };

        seen.set(key, groupObj);
        groups.push(groupObj);
      }

      seen.get(key)!.items.push(cat);
    }

    return groups;
  }, [isArabic]);

  // تصفية المنتجات والبحث والترتيب
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = (RAW_CATALOG as ProductItem[]).filter((item) => {
      const matchesCat =
        selectedCategory === "all-beauty" ||
        item.categories.includes(selectedCategory);

      if (!matchesCat) return false;

      if (!q) return true;

      const haystack = [
        item.nameAr,
        item.nameEn,
        item.typeAr,
        item.typeEn,
        item.shadeAr,
        item.shadeEn,
        item.descAr,
        item.descEn,
        ...item.categories.map((id) => {
          const c = categoryMap[id];
          return c ? `${c.ar} ${c.en}` : "";
        }),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });

    const sorted = [...list];

    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      sorted.sort((a, b) => {
        const nA = isArabic ? a.nameAr : a.nameEn;
        const nB = isArabic ? b.nameAr : b.nameEn;

        return nA.localeCompare(
          nB,
          isArabic ? "ar" : "en"
        );
      });
    }

    return sorted;
  }, [
    selectedCategory,
    searchQuery,
    sortBy,
    isArabic,
    categoryMap,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / PAGE_SIZE)
  );

  const safePage = Math.min(currentPage, totalPages);

  // تقسيم المنتجات إلى صفحات
  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;

    return filteredProducts.slice(
      start,
      start + PAGE_SIZE
    );
  }, [filteredProducts, safePage]);

  // اختيار قسم
  const handleSelectCategory = (catId: string) => {
    setSelectedCategory(catId);
    setCurrentPage(1);
  };

  // البحث
  const handleSearchChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  // الترتيب
  const handleSortChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setSortBy(e.target.value);
    setCurrentPage(1);
  };

  // إضافة أو إزالة المفضلة
  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  };

  // إضافة منتج إلى السلة
  const addToCart = (
    product: ProductItem,
    openDrawer = false
  ) => {
    setCheckoutStep("bag");
    setFormError("");

    setCart((prev) => {
      const existing = prev.find(
        (entry) => entry.product.id === product.id
      );

      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id
            ? {
                ...entry,
                qty: entry.qty + 1,
              }
            : entry
        );
      }

      return [
        ...prev,
        {
          product,
          qty: 1,
        },
      ];
    });

    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  // تعديل كمية المنتج
  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.product.id === id
            ? {
                ...entry,
                qty: entry.qty + delta,
              }
            : entry
        )
        .filter((entry) => entry.qty > 0)
    );
  };

  // حذف منتج من السلة
  const removeFromCart = (id: string) => {
    setCart((prev) =>
      prev.filter((entry) => entry.product.id !== id)
    );
  };

  // عدد المنتجات في السلة
  const cartCount = useMemo(
    () =>
      cart.reduce(
        (sum, entry) => sum + entry.qty,
        0
      ),
    [cart]
  );

  // إجمالي سعر السلة
  const cartSubtotal = useMemo(
    () =>
      cart.reduce(
        (sum, entry) =>
          sum + entry.product.price * entry.qty,
        0
      ),
    [cart]
  );

  // تأكيد الطلب
  const handleConfirmOrder = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (
      !customerName.trim() ||
      !phone.trim() ||
      !address.trim()
    ) {
      setFormError(t.requiredFieldsError);
      return;
    }

    const orderSummary: OrderSummary = {
      orderNumber: `ORV-${Math.floor(
        100000 + Math.random() * 900000
      )}`,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      paymentMethod,
      total: cartSubtotal,
      itemsCount: cartCount,
    };

    setLastOrder(orderSummary);
    setCart([]);
    setFormError("");
    setCheckoutStep("success");
  };

  const activeCategoryObj =
    categoryMap[selectedCategory] || CATEGORIES[0];

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      lang={language}
      className="min-h-screen bg-[#F1F4F2] text-[#071A2F] transition-colors duration-500 selection:bg-emerald-500/25 selection:text-emerald-800 dark:bg-[#030906] dark:text-white dark:selection:bg-emerald-500/30 dark:selection:text-emerald-200"
    >
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-emerald-900/10 bg-white/85 backdrop-blur-xl transition-colors duration-300 dark:border-emerald-500/15 dark:bg-[#06110C]/90">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 py-4 md:px-10">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/15 to-teal-500/10 text-emerald-700 shadow-sm dark:border-emerald-400/25 dark:text-emerald-400">
              <Crown className="h-5 w-5" />
            </div>

            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-lg font-black tracking-tight text-[#071A2F] dark:text-white sm:text-xl">
                  {t.brand}
                </h1>

                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:border-emerald-400/25 dark:text-emerald-400">
                  {t.categoriesCount(CATEGORIES.length)}
                </span>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300">
                {t.tagline}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (checkoutStep === "success") {
                setCheckoutStep("bag");
              }

              setIsCartOpen(true);
            }}
            className="relative inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 px-5 py-2.5 text-xs font-bold text-white shadow-[0_10px_25px_rgba(16,185,129,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(16,185,129,0.38)]"
          >
            <ShoppingBag className="h-4 w-4" />

            <span>{t.bagTitle}</span>

            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-black text-emerald-800">
              {cartCount}
            </span>
          </button>
        </div>

        {/* Search & Sort Bar */}
        <div className="border-t border-emerald-900/10 bg-[#F1F4F2]/75 dark:border-emerald-500/10 dark:bg-[#040B08]/80">
          <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-5 py-3 sm:flex-row sm:items-center sm:justify-between md:px-10">
            <div className="relative flex-1">
              <Search
                className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 ${
                  isArabic ? "right-3.5" : "left-3.5"
                }`}
              />

              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder={t.searchPlaceholder}
                className={`w-full rounded-xl border border-emerald-900/15 bg-white py-2.5 text-sm text-[#071A2F] placeholder-slate-400 outline-none transition focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#071810] dark:text-white dark:placeholder-slate-400 dark:focus:border-emerald-400 ${
                  isArabic ? "pr-10 pl-9" : "pl-10 pr-9"
                }`}
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setCurrentPage(1);
                  }}
                  aria-label="Clear search"
                  className={`absolute top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white ${
                    isArabic ? "left-3" : "right-3"
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />

              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.sortLabel}
              </span>

              <select
                value={sortBy}
                onChange={handleSortChange}
                className="rounded-xl border border-emerald-900/15 bg-white px-3 py-2 text-xs font-medium text-[#071A2F] outline-none transition focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#071810] dark:text-white dark:focus:border-emerald-400"
              >
                <option value="featured">{t.sortFeatured}</option>
                <option value="price-asc">{t.sortPriceAsc}</option>
                <option value="price-desc">{t.sortPriceDesc}</option>
                <option value="name">{t.sortName}</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-5 py-8 md:px-10 lg:grid-cols-12">
        {/* Sidebar Categories */}
        <aside className="lg:col-span-3">
          <div className="rounded-2xl border border-emerald-900/10 bg-white/90 p-4 shadow-sm backdrop-blur-md dark:border-emerald-500/20 dark:bg-[#071810]/90 lg:sticky lg:top-36 lg:max-h-[calc(100vh-10.5rem)] lg:overflow-y-auto">
            <div className="mb-3 flex items-center justify-between border-b border-emerald-900/10 pb-3 dark:border-emerald-500/15">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
                <Layers className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>{t.allCategories}</span>
              </div>

              {selectedCategory !== "all-beauty" && (
                <button
                  type="button"
                  onClick={() => handleSelectCategory("all-beauty")}
                  className="text-[11px] font-bold text-emerald-700 hover:underline dark:text-emerald-400"
                >
                  {isArabic ? "الكل" : "All"}
                </button>
              )}
            </div>

            <div className="space-y-4">
              {groupedCategories.map((group) => (
                <div key={group.groupLabel}>
                  <div className="mb-1.5 px-2 text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    {group.groupLabel}
                  </div>

                  <div className="space-y-1">
                    {group.items.map((cat) => {
                      const active = selectedCategory === cat.id;

                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => handleSelectCategory(cat.id)}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs transition ${
                            active
                              ? "border border-emerald-500/40 bg-emerald-500/15 font-bold text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-500/20 dark:text-emerald-300"
                              : "border border-transparent text-slate-700 hover:bg-emerald-500/10 hover:text-emerald-900 dark:text-slate-300 dark:hover:bg-emerald-950/60 dark:hover:text-white"
                          }`}
                        >
                          <span className="truncate text-start">
                            {isArabic ? cat.ar : cat.en}
                          </span>

                          <span
                            className={`ms-2 rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                              active
                                ? "bg-emerald-600/20 text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-300"
                                : "bg-slate-200/80 text-slate-600 dark:bg-[#0B2419] dark:text-slate-400"
                            }`}
                          >
                            {categoryCounts[cat.id] ?? 0}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid & Pagination */}
        <main className="lg:col-span-9">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-900/10 bg-white/90 px-5 py-4 shadow-sm backdrop-blur-md dark:border-emerald-500/20 dark:bg-[#071810]/90">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />

              <h2 className="text-base font-black text-[#071A2F] dark:text-white">
                {isArabic
                  ? activeCategoryObj.ar
                  : activeCategoryObj.en}
              </h2>
            </div>

            <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
              {t.resultsCount(
                filteredProducts.length,
                RAW_CATALOG.length
              )}
            </p>
          </div>

          {paginatedProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-600/30 bg-white/70 px-6 py-16 text-center dark:border-emerald-500/25 dark:bg-[#071810]/70">
              <Sparkles className="mb-3 h-8 w-8 text-emerald-600 dark:text-emerald-400" />

              <h3 className="text-base font-bold text-[#071A2F] dark:text-white">
                {t.noResultsTitle}
              </h3>

              <p className="mt-1 max-w-md text-xs text-slate-600 dark:text-slate-300">
                {t.noResultsDesc}
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all-beauty");
                  setSortBy("featured");
                  setCurrentPage(1);
                }}
                className="mt-4 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 px-5 py-2.5 text-xs font-bold text-white shadow-md transition hover:-translate-y-0.5"
              >
                {t.resetFilters}
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {paginatedProducts.map((product) => {
                  const isFav = favorites.includes(product.id);

                  const cartEntry = cart.find(
                    (e) => e.product.id === product.id
                  );

                  const title = isArabic
                    ? product.nameAr
                    : product.nameEn;

                  const typeLabel = isArabic
                    ? product.typeAr
                    : product.typeEn;

                  const shadeLabel = isArabic
                    ? product.shadeAr
                    : product.shadeEn;

                  const descLabel = isArabic
                    ? product.descAr
                    : product.descEn;

                  return (
                    <article
                      key={product.id}
                      className="group flex flex-col justify-between rounded-2xl border border-emerald-900/10 bg-white/95 p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-md dark:border-emerald-500/20 dark:bg-[#071810]/95 dark:hover:border-emerald-400/50 dark:hover:shadow-[0_0_30px_rgba(16,185,129,0.1)]"
                    >
                      <div>
                        {/* Swatch Header */}
                        <div className="mb-4 flex items-center justify-between gap-2 rounded-xl border border-emerald-900/10 bg-[#F1F4F2] p-3 dark:border-emerald-500/15 dark:bg-[#040D09]">
                          <div className="flex items-center gap-3">
                            <span
                              className="h-9 w-9 shrink-0 rounded-full border border-black/15 shadow-inner dark:border-white/20"
                              style={{
                                backgroundColor: product.accent,
                              }}
                            />

                            <div className="min-w-0">
                              <div className="truncate text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                                {typeLabel}
                              </div>

                              <div className="truncate text-xs text-slate-600 dark:text-slate-300">
                                {t.shade}: {shadeLabel}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => setActiveProduct(product)}
                              title={t.quickView}
                              className="rounded-lg p-1.5 text-slate-500 transition hover:bg-emerald-500/15 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-300"
                            >
                              <Eye className="h-4 w-4" />
                            </button>

                            <button
                              type="button"
                              onClick={() => toggleFavorite(product.id)}
                              title={t.favorite}
                              className={`rounded-lg p-1.5 transition hover:bg-emerald-500/15 ${
                                isFav
                                  ? "text-rose-500"
                                  : "text-slate-500 hover:text-rose-500 dark:text-slate-400"
                              }`}
                            >
                              <Heart
                                className="h-4 w-4"
                                fill={
                                  isFav ? "currentColor" : "none"
                                }
                              />
                            </button>
                          </div>
                        </div>

                        <h3 className="text-sm font-black text-[#071A2F] transition-colors group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300">
                          {title}
                        </h3>

                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {descLabel}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-emerald-900/10 pt-3.5 dark:border-emerald-500/15">
                        <div className="text-sm font-black text-emerald-700 dark:text-emerald-400">
                          {product.price}{" "}

                          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {t.currency}
                          </span>
                        </div>

                        {cartEntry ? (
                          <div className="flex items-center gap-1.5">
                            <div className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2 py-1 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQty(product.id, -1)
                                }
                                className="rounded-full p-0.5 hover:bg-emerald-500/20"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3 w-3" />
                              </button>

                              <span className="min-w-4 text-center">
                                {cartEntry.qty}
                              </span>

                              <button
                                type="button"
                                onClick={() =>
                                  updateQty(product.id, 1)
                                }
                                className="rounded-full p-0.5 hover:bg-emerald-500/20"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                setCheckoutStep("form");
                                setIsCartOpen(true);
                              }}
                              className="rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 px-3 py-1.5 text-[11px] font-bold text-white shadow-sm transition hover:opacity-95"
                            >
                              {t.buyNow}
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => addToCart(product, false)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:opacity-95"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            <span>{t.addToBag}</span>
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-900/10 bg-white/90 px-5 py-3.5 shadow-sm dark:border-emerald-500/20 dark:bg-[#071810]/90">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    {t.pageOf(safePage, totalPages)}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() =>
                        setCurrentPage((p) =>
                          Math.max(1, p - 1)
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-xl border border-emerald-900/15 bg-[#F1F4F2] px-3.5 py-1.5 text-xs font-semibold text-[#071A2F] transition hover:border-emerald-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-emerald-500/20 dark:bg-[#040D09] dark:text-white"
                    >
                      {isArabic ? (
                        <ChevronRight className="h-4 w-4" />
                      ) : (
                        <ChevronLeft className="h-4 w-4" />
                      )}

                      <span>{t.prev}</span>
                    </button>

                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() =>
                        setCurrentPage((p) =>
                          Math.min(totalPages, p + 1)
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-xl border border-emerald-900/15 bg-[#F1F4F2] px-3.5 py-1.5 text-xs font-semibold text-[#071A2F] transition hover:border-emerald-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-emerald-500/20 dark:bg-[#040D09] dark:text-white"
                    >
                      <span>{t.next}</span>

                      {isArabic ? (
                        <ChevronLeft className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* Quick View Modal */}
      {activeProduct && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-emerald-500/25 bg-white p-6 text-[#071A2F] shadow-2xl dark:border-emerald-400/25 dark:bg-[#071810] dark:text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-emerald-900/10 pb-4 dark:border-emerald-500/15">
              <div className="flex items-center gap-3">
                <span
                  className="h-11 w-11 rounded-full border border-black/15 dark:border-white/20"
                  style={{
                    backgroundColor: activeProduct.accent,
                  }}
                />

                <div>
                  <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    {isArabic
                      ? activeProduct.typeAr
                      : activeProduct.typeEn}
                  </div>

                  <h3 className="text-base font-black">
                    {isArabic
                      ? activeProduct.nameAr
                      : activeProduct.nameEn}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-emerald-950/70 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                {isArabic
                  ? activeProduct.descAr
                  : activeProduct.descEn}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                <span className="rounded-lg border border-emerald-900/10 bg-[#F1F4F2] px-3 py-1.5 text-slate-700 dark:border-emerald-500/15 dark:bg-[#040D09] dark:text-slate-200">
                  {t.shade}:{" "}

                  <strong className="text-emerald-700 dark:text-emerald-400">
                    {isArabic
                      ? activeProduct.shadeAr
                      : activeProduct.shadeEn}
                  </strong>
                </span>

                <span className="rounded-lg border border-emerald-900/10 bg-[#F1F4F2] px-3 py-1.5 font-black text-emerald-700 dark:border-emerald-500/15 dark:bg-[#040D09] dark:text-emerald-400">
                  {activeProduct.price} {t.currency}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-emerald-900/10 pt-4 dark:border-emerald-500/15">
              <button
                type="button"
                onClick={() =>
                  toggleFavorite(activeProduct.id)
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-900/15 bg-white px-4 py-2 text-xs font-bold text-slate-700 transition hover:border-rose-400 dark:border-emerald-500/25 dark:bg-[#040D09] dark:text-slate-200"
              >
                <Heart
                  className={`h-4 w-4 ${
                    favorites.includes(activeProduct.id)
                      ? "text-rose-500"
                      : "text-slate-400"
                  }`}
                  fill={
                    favorites.includes(activeProduct.id)
                      ? "currentColor"
                      : "none"
                  }
                />

                <span>{t.favorite}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  addToCart(activeProduct, false);
                  setActiveProduct(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-bold text-emerald-800 transition hover:bg-emerald-500/20 dark:text-emerald-300"
              >
                <Plus className="h-4 w-4" />
                <span>{t.addToBag}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  addToCart(activeProduct, true);
                  setCheckoutStep("form");
                  setActiveProduct(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 px-5 py-2 text-xs font-bold text-white shadow-md transition hover:opacity-95"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>{t.buyNow}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Purchase Bag & Checkout Drawer */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm"
          onClick={() => setIsCartOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col justify-between border-s border-emerald-900/15 bg-white p-5 text-[#071A2F] shadow-2xl dark:border-emerald-500/20 dark:bg-[#071810] dark:text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex min-h-0 flex-1 flex-col">
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-emerald-900/10 pb-4 dark:border-emerald-500/15">
                <div className="flex items-center gap-2 text-base font-black text-emerald-800 dark:text-emerald-300">
                  <ShoppingBag className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />

                  <span>
                    {checkoutStep === "form"
                      ? t.checkoutTitle
                      : t.bagTitle}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-emerald-950/70 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Step 1: Bag Items */}
              {checkoutStep === "bag" && (
                <div className="mt-4 flex-1 space-y-3 overflow-y-auto pe-1">
                  {cart.length === 0 ? (
                    <p className="py-14 text-center text-xs text-slate-500 dark:text-slate-400">
                      {t.emptyBag}
                    </p>
                  ) : (
                    cart.map(({ product, qty }) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-emerald-900/10 bg-[#F1F4F2] p-3 dark:border-emerald-500/15 dark:bg-[#040D09]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className="h-8 w-8 shrink-0 rounded-full border border-black/15 dark:border-white/20"
                            style={{
                              backgroundColor: product.accent,
                            }}
                          />

                          <div className="min-w-0">
                            <div className="truncate text-xs font-bold">
                              {isArabic
                                ? product.nameAr
                                : product.nameEn}
                            </div>

                            <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                              {product.price * qty} {t.currency}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              updateQty(product.id, -1)
                            }
                            className="rounded-lg border border-emerald-900/15 bg-white p-1 text-slate-700 hover:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#071810] dark:text-slate-200"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>

                          <span className="min-w-5 text-center text-xs font-bold">
                            {qty}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQty(product.id, 1)
                            }
                            className="rounded-lg border border-emerald-900/15 bg-white p-1 text-slate-700 hover:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#071810] dark:text-slate-200"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(product.id)
                            }
                            className="ms-1 rounded-lg p-1 text-slate-400 hover:bg-rose-500/10 hover:text-rose-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Step 2: Checkout Form */}
              {checkoutStep === "form" && (
                <form
                  id="beauty-checkout-form"
                  onSubmit={handleConfirmOrder}
                  className="mt-4 flex-1 space-y-3.5 overflow-y-auto pe-1"
                >
                  {formError && (
                    <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs font-semibold text-rose-700 dark:text-rose-300">
                      {formError}
                    </div>
                  )}

                  <div>
                    <label className="mb-1 flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
                      <User className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>{t.namePlaceholder}</span>
                    </label>

                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) =>
                        setCustomerName(e.target.value)
                      }
                      placeholder={t.namePlaceholder}
                      className="w-full rounded-xl border border-emerald-900/15 bg-[#F1F4F2] px-3.5 py-2.5 text-xs text-[#071A2F] outline-none transition focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#040D09] dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="mb-1 flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
                      <Phone className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>{t.phonePlaceholder}</span>
                    </label>

                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) =>
                        setPhone(e.target.value)
                      }
                      placeholder={t.phonePlaceholder}
                      className="w-full rounded-xl border border-emerald-900/15 bg-[#F1F4F2] px-3.5 py-2.5 text-xs text-[#071A2F] outline-none transition focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#040D09] dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="mb-1 flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
                      <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>{t.addressPlaceholder}</span>
                    </label>

                    <textarea
                      rows={3}
                      value={address}
                      onChange={(e) =>
                        setAddress(e.target.value)
                      }
                      placeholder={t.addressPlaceholder}
                      className="w-full rounded-xl border border-emerald-900/15 bg-[#F1F4F2] px-3.5 py-2.5 text-xs text-[#071A2F] outline-none transition focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#040D09] dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        setPaymentMethod("cod")
                      }
                      className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                        paymentMethod === "cod"
                          ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                          : "border-emerald-900/15 bg-[#F1F4F2] text-slate-600 dark:border-emerald-500/20 dark:bg-[#040D09] dark:text-slate-300"
                      }`}
                    >
                      <Banknote className="h-4 w-4" />
                      <span>{t.codLabel}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setPaymentMethod("card")
                      }
                      className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                        paymentMethod === "card"
                          ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                          : "border-emerald-900/15 bg-[#F1F4F2] text-slate-600 dark:border-emerald-500/20 dark:bg-[#040D09] dark:text-slate-300"
                      }`}
                    >
                      <CreditCard className="h-4 w-4" />
                      <span>{t.cardLabel}</span>
                    </button>
                  </div>
                </form>
              )}

              {/* Step 3: Order Confirmation */}
              {checkoutStep === "success" && lastOrder && (
                <div className="my-auto space-y-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600 dark:text-emerald-400" />

                  <h3 className="text-base font-black text-emerald-900 dark:text-emerald-200">
                    {t.orderSuccessTitle}
                  </h3>

                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {t.orderSuccessDesc}
                  </p>

                  <div className="space-y-1.5 rounded-xl border border-emerald-500/20 bg-white/80 p-3 text-start text-xs dark:bg-[#040D09]/80">
                    <div>
                      <span className="text-slate-500 dark:text-slate-400">
                        {t.orderNumberLabel}{" "}
                      </span>

                      <strong className="text-emerald-700 dark:text-emerald-400">
                        {lastOrder.orderNumber}
                      </strong>
                    </div>

                    <div>
                      <span className="text-slate-500 dark:text-slate-400">
                        {isArabic ? "العميلة:" : "Customer:"}{" "}
                      </span>

                      <strong className="font-bold">
                        {lastOrder.customerName}
                      </strong>
                    </div>

                    <div>
                      <span className="text-slate-500 dark:text-slate-400">
                        {t.subtotal}:{" "}
                      </span>

                      <strong className="text-emerald-700 dark:text-emerald-400">
                        {lastOrder.total} {t.currency}
                      </strong>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setCheckoutStep("bag");
                      setIsCartOpen(false);
                    }}
                    className="w-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 py-2.5 text-xs font-bold text-white shadow-md"
                  >
                    {t.continueShopping}
                  </button>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            {checkoutStep === "bag" && cart.length > 0 && (
              <div className="border-t border-emerald-900/10 pt-4 dark:border-emerald-500/15">
                <div className="mb-3 flex items-center justify-between text-sm font-black">
                  <span className="text-slate-700 dark:text-slate-200">
                    {t.subtotal}
                  </span>

                  <span className="text-emerald-700 dark:text-emerald-400">
                    {cartSubtotal} {t.currency}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setCheckoutStep("form")}
                  className="w-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 py-3 text-xs font-bold text-white shadow-md transition hover:opacity-95"
                >
                  {t.continueToCheckout}
                </button>
              </div>
            )}

            {checkoutStep === "form" && (
              <div className="border-t border-emerald-900/10 pt-4 dark:border-emerald-500/15">
                <div className="mb-3 flex items-center justify-between text-sm font-black">
                  <span className="text-slate-700 dark:text-slate-200">
                    {t.subtotal}
                  </span>

                  <span className="text-emerald-700 dark:text-emerald-400">
                    {cartSubtotal} {t.currency}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCheckoutStep("bag")}
                    className="inline-flex items-center justify-center gap-1 rounded-full border border-emerald-900/15 bg-[#F1F4F2] px-4 py-3 text-xs font-bold text-slate-700 dark:border-emerald-500/20 dark:bg-[#040D09] dark:text-slate-200"
                  >
                    <ArrowRight
                      className={`h-3.5 w-3.5 ${
                        isArabic ? "" : "rotate-180"
                      }`}
                    />

                    <span>{t.backToBag}</span>
                  </button>

                  <button
                    type="submit"
                    form="beauty-checkout-form"
                    className="flex-1 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 py-3 text-xs font-bold text-white shadow-md transition hover:opacity-95"
                  >
                    {t.confirmOrder}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
