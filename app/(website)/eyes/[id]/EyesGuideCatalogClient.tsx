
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
  CheckCircle2,
} from "lucide-react";

import { useLanguage } from "@/app/context/LanguageContext";

import {
  EYE_GUIDE_CATEGORIES,
  RAW_EYES_CATALOG,
  type EyeGuideItem,
} from "../data/eyesGuideData";

const PAGE_SIZE = 12;

const CART_STORAGE_KEY = "orvelia_eyes_cart_v1";
const FAV_STORAGE_KEY = "orvelia_eyes_fav_v1";

type EyeShapeFilterKey = "all" | "almond" | "round" | "hooded" | "wide";

interface EyesGuideCatalogProps {
  initialCategory: string;
}

const EYE_SHAPE_FILTERS: {
  id: EyeShapeFilterKey;
  ar: string;
  en: string;
  keywords: string[];
}[] = [
  {
    id: "all",
    ar: "الكل",
    en: "All",
    keywords: [],
  },
  {
    id: "almond",
    ar: "لوزية",
    en: "Almond",
    keywords: ["لوز", "لوزية", "almond"],
  },
  {
    id: "round",
    ar: "مستديرة",
    en: "Round",
    keywords: ["مستدير", "مستديرة", "دائرية", "round"],
  },
  {
    id: "hooded",
    ar: "مبطنة",
    en: "Hooded",
    keywords: ["مبطن", "مبطنة", "hooded"],
  },
  {
    id: "wide",
    ar: "واسعة",
    en: "Wide",
    keywords: ["واسع", "واسعة", "wide"],
  },
];

export interface CartEntry {
  item: EyeGuideItem;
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

export default function EyesGuideCatalog({
  initialCategory,
}: EyesGuideCatalogProps) {
  const { language } = useLanguage();

  const isArabic = language === "ar";

  // القسم الحالي يتم استقباله من رابط الصفحة
  const [selectedCategory, setSelectedCategory] =
    useState<string>(initialCategory);

  const [selectedEyeShape, setSelectedEyeShape] =
    useState<EyeShapeFilterKey>("all");

  const [searchQuery, setSearchQuery] = useState<string>("");

  const [sortBy, setSortBy] = useState<string>("featured");

  const [currentPage, setCurrentPage] = useState<number>(1);

  // المفضلة
  const [favorites, setFavorites] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];

    try {
      const saved = window.localStorage.getItem(FAV_STORAGE_KEY);

      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  // حقيبة الشراء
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

  const [activeItem, setActiveItem] =
    useState<EyeGuideItem | null>(null);

  // بيانات العميل
  const [customerName, setCustomerName] = useState<string>("");

  const [phone, setPhone] = useState<string>("");

  const [address, setAddress] = useState<string>("");

  const [paymentMethod, setPaymentMethod] =
    useState<"cod" | "card">("cod");

  const [formError, setFormError] = useState<string>("");

  const [lastOrder, setLastOrder] =
    useState<OrderSummary | null>(null);

  // مزامنة القسم المختار مع الرابط
  useEffect(() => {
    const categoryExists = EYE_GUIDE_CATEGORIES.some(
      (category) => category.id === initialCategory
    );

    setSelectedCategory(
      categoryExists ? initialCategory : "all-eyes"
    );

    setSelectedEyeShape("all");
    setSearchQuery("");
    setSortBy("featured");
    setCurrentPage(1);
  }, [initialCategory]);

  // حفظ السلة
  useEffect(() => {
    try {
      window.localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cart)
      );
    } catch {
      // تجاهل أخطاء التخزين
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
      // تجاهل أخطاء التخزين
    }
  }, [favorites]);

  // النصوص العربية والإنجليزية
  const t = {
    brand: isArabic
      ? "دليل العيون • أورفيليا"
      : "EYES GUIDE • ORVELIA",

    tagline: isArabic
      ? "دليل شامل للعدسات، الرموش، الماسكارا، الآيلاينر، الكحل، ظلال العيون وتحليل شكل العين"
      : "Complete guide to lenses, lashes, mascara, eyeliner, kohl, eyeshadow & eye shape analysis",

    searchPlaceholder: isArabic
      ? "ابحثي بالعدسات، الرموش، السموكي، شكل العين، أو الدرجة..."
      : "Search lenses, lashes, smoky, eye shape, or shade...",

    sortLabel: isArabic ? "الترتيب:" : "Sort:",

    sortFeatured: isArabic ? "المميزة" : "Featured",

    sortPriceAsc: isArabic
      ? "السعر: الأقل إلى الأعلى"
      : "Price: Low to High",

    sortPriceDesc: isArabic
      ? "السعر: الأعلى إلى الأقل"
      : "Price: High to Low",

    sortName: isArabic ? "الاسم أبجدياً" : "Name A–Z",

    allCategories: isArabic
      ? "أقسام دليل العيون"
      : "Eyes Guide Sections",

    eyeShapeBarLabel: isArabic
      ? "شكل العين:"
      : "Eye Shape:",

    resultsCount: (count: number, total: number) =>
      isArabic
        ? `عرض ${count} من أصل ${total} عنصر في الدليل`
        : `Showing ${count} of ${total} guide entries`,

    shade: isArabic
      ? "الدرجة / الأسلوب"
      : "Shade / Style",

    eyeShape: isArabic
      ? "شكل العين الأنسب"
      : "Best Eye Shape",

    proTip: isArabic
      ? "نصيحة خبير"
      : "Pro Tip",

    freeGuide: isArabic
      ? "دليل مجاني"
      : "Free Guide",

    addToBag: isArabic
      ? "أضيفي للشراء"
      : "Add to Buy",

    buyNow: isArabic
      ? "اشتري الآن"
      : "Buy Now",

    quickView: isArabic
      ? "معاينة سريعة"
      : "Quick View",

    favorite: isArabic
      ? "المفضلة"
      : "Favorite",

    bagTitle: isArabic
      ? "حقيبة الشراء"
      : "Purchase Bag",

    checkoutTitle: isArabic
      ? "بيانات التوصيل والطلب"
      : "Delivery & Checkout",

    emptyBag: isArabic
      ? "حقيبة الشراء فارغة حالياً. اختاري أي منتج من دليل العيون لإضافته."
      : "Your purchase bag is empty. Add any item from the eyes guide.",

    subtotal: isArabic
      ? "الإجمالي المستحق"
      : "Total Due",

    continueToCheckout: isArabic
      ? "متابعة لإتمام الشراء"
      : "Continue to Checkout",

    backToBag: isArabic
      ? "العودة للحقيبة"
      : "Back to Bag",

    confirmOrder: isArabic
      ? "تأكيد وإرسال الطلب"
      : "Confirm & Place Order",

    namePlaceholder: isArabic
      ? "الاسم الكامل"
      : "Full Name",

    phonePlaceholder: isArabic
      ? "رقم الهاتف / واتساب"
      : "Phone / WhatsApp",

    addressPlaceholder: isArabic
      ? "المدينة، الحي، والشارع بالتفصيل"
      : "City, district, and street address",

    codLabel: isArabic
      ? "الدفع عند الاستلام"
      : "Cash on Delivery",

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

    orderNumberLabel: isArabic
      ? "رقم الطلب:"
      : "Order #:",

    continueShopping: isArabic
      ? "متابعة الاستعراض"
      : "Continue Browsing",

    currency: isArabic
      ? "ر.س"
      : "SAR",

    pageOf: (page: number, pages: number) =>
      isArabic
        ? `صفحة ${page} من ${pages}`
        : `Page ${page} of ${pages}`,

    prev: isArabic
      ? "السابق"
      : "Prev",

    next: isArabic
      ? "التالي"
      : "Next",

    noResultsTitle: isArabic
      ? "لا توجد نتائج مطابقة لبحثكِ"
      : "No matching guide items found",

    noResultsDesc: isArabic
      ? "جرّبي تغيير كلمة البحث أو اختيار شكل عين أو قسم آخر."
      : "Try clearing your search, changing eye shape, or selecting another section.",

    resetFilters: isArabic
      ? "إعادة ضبط الفلاتر"
      : "Reset Filters",

    categoriesCount: (n: number) =>
      isArabic
        ? `${n} قسم`
        : `${n} sections`,
  };

  // خريطة الأقسام
  const categoryMap = useMemo(() => {
    const map: Record<
      string,
      (typeof EYE_GUIDE_CATEGORIES)[number]
    > = {};

    for (const cat of EYE_GUIDE_CATEGORIES) {
      map[cat.id] = cat;
    }

    return map;
  }, []);

  // حساب عدد العناصر في كل قسم
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};

    for (const cat of EYE_GUIDE_CATEGORIES) {
      counts[cat.id] = 0;
    }

    for (const item of RAW_EYES_CATALOG) {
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
      items: typeof EYE_GUIDE_CATEGORIES;
    }[] = [];

    const seen = new Map<
      string,
      {
        groupLabel: string;
        items: typeof EYE_GUIDE_CATEGORIES;
      }
    >();

    for (const cat of EYE_GUIDE_CATEGORIES) {
      const key = isArabic ? cat.groupAr : cat.groupEn;

      if (!seen.has(key)) {
        const groupObj = {
          groupLabel: key,
          items: [] as typeof EYE_GUIDE_CATEGORIES,
        };

        seen.set(key, groupObj);
        groups.push(groupObj);
      }

      seen.get(key)!.items.push(cat);
    }

    return groups;
  }, [isArabic]);

  // البحث والتصفية
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const shapeFilter = EYE_SHAPE_FILTERS.find(
      (s) => s.id === selectedEyeShape
    );

    const list = RAW_EYES_CATALOG.filter((item) => {
      const matchesCat =
        selectedCategory === "all-eyes" ||
        item.categories.includes(selectedCategory);

      if (!matchesCat) return false;

      if (shapeFilter && shapeFilter.id !== "all") {
        const shapeHaystack =
          `${item.eyeShapeAr} ${item.eyeShapeEn} ${item.descAr} ${item.descEn}`.toLowerCase();

        const matchesShape = shapeFilter.keywords.some((kw) =>
          shapeHaystack.includes(kw.toLowerCase())
        );

        if (!matchesShape) return false;
      }

      if (!q) return true;

      const haystack = [
        item.nameAr,
        item.nameEn,
        item.typeAr,
        item.typeEn,
        item.shadeAr,
        item.shadeEn,
        item.eyeShapeAr,
        item.eyeShapeEn,
        item.descAr,
        item.descEn,
        item.tipAr,
        item.tipEn,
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
    selectedEyeShape,
    searchQuery,
    sortBy,
    isArabic,
    categoryMap,
  ]);

  // الصفحات
  const totalPages = Math.max(
    1,
    Math.ceil(filteredItems.length / PAGE_SIZE)
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;

    return filteredItems.slice(
      start,
      start + PAGE_SIZE
    );
  }, [filteredItems, safePage]);

  // اختيار القسم
  const handleSelectCategory = (catId: string) => {
    setSelectedCategory(catId);
    setCurrentPage(1);
  };

  // اختيار شكل العين
  const handleSelectEyeShape = (
    shapeId: EyeShapeFilterKey
  ) => {
    setSelectedEyeShape(shapeId);
    setCurrentPage(1);
  };

  // إعادة ضبط الفلاتر
  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all-eyes");
    setSelectedEyeShape("all");
    setSortBy("featured");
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

  // المفضلة
  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  };

  // إضافة إلى السلة
  const addToCart = (
    item: EyeGuideItem,
    openDrawer = false
  ) => {
    setCheckoutStep("bag");
    setFormError("");

    setCart((prev) => {
      const existing = prev.find(
        (entry) => entry.item.id === item.id
      );

      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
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
          item,
          qty: 1,
        },
      ];
    });

    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  // تعديل الكمية
  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.item.id === id
            ? {
                ...entry,
                qty: entry.qty + delta,
              }
            : entry
        )
        .filter((entry) => entry.qty > 0)
    );
  };

  // حذف عنصر من السلة
  const removeFromCart = (id: string) => {
    setCart((prev) =>
      prev.filter((entry) => entry.item.id !== id)
    );
  };

  // عدد العناصر
  const cartCount = useMemo(
    () =>
      cart.reduce(
        (sum, entry) => sum + entry.qty,
        0
      ),
    [cart]
  );

  // إجمالي السلة
  const cartSubtotal = useMemo(
    () =>
      cart.reduce(
        (sum, entry) =>
          sum + entry.item.price * entry.qty,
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
      orderNumber: `EYE-${Math.floor(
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
    categoryMap[selectedCategory] || EYE_GUIDE_CATEGORIES[0];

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
                  {t.categoriesCount(
                    EYE_GUIDE_CATEGORIES.length - 1
                  )}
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
                <option value="featured">
                  {t.sortFeatured}
                </option>

                <option value="price-asc">
                  {t.sortPriceAsc}
                </option>

                <option value="price-desc">
                  {t.sortPriceDesc}
                </option>

                <option value="name">
                  {t.sortName}
                </option>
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

              {selectedCategory !== "all-eyes" && (
                <button
                  type="button"
                  onClick={() =>
                    handleSelectCategory("all-eyes")
                  }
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
                      const active =
                        selectedCategory === cat.id;

                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() =>
                            handleSelectCategory(cat.id)
                          }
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

        {/* Guide Grid & Pagination */}
        <main className="lg:col-span-9">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-900/10 bg-white/90 px-5 py-4 shadow-sm backdrop-blur-md dark:border-emerald-500/20 dark:bg-[#071810]/90">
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
                filteredItems.length,
                RAW_EYES_CATALOG.length
              )}
            </p>
          </div>

          {/* Eye Shape Filter Strip */}
          <div className="mb-6 flex flex-wrap items-center gap-2 rounded-2xl border border-emerald-900/10 bg-white/90 px-4 py-3 shadow-sm backdrop-blur-md dark:border-emerald-500/20 dark:bg-[#071810]/90">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
              <Eye className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />

              {t.eyeShapeBarLabel}
            </span>

            <div className="flex flex-wrap items-center gap-1.5">
              {EYE_SHAPE_FILTERS.map((shape) => {
                const active =
                  selectedEyeShape === shape.id;

                return (
                  <button
                    key={shape.id}
                    type="button"
                    onClick={() =>
                      handleSelectEyeShape(shape.id)
                    }
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      active
                        ? "bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-sm"
                        : "border border-emerald-900/15 bg-[#F1F4F2] text-slate-700 hover:border-emerald-500/40 dark:border-emerald-500/20 dark:bg-[#040D09] dark:text-slate-300"
                    }`}
                  >
                    {isArabic ? shape.ar : shape.en}
                  </button>
                );
              })}
            </div>
          </div>

          {paginatedItems.length === 0 ? (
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
                onClick={handleResetFilters}
                className="mt-4 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 px-5 py-2.5 text-xs font-bold text-white shadow-md transition hover:-translate-y-0.5"
              >
                {t.resetFilters}
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {paginatedItems.map((item) => {
                  const isFav = favorites.includes(item.id);

                  const cartEntry = cart.find(
                    (e) => e.item.id === item.id
                  );

                  const title = isArabic
                    ? item.nameAr
                    : item.nameEn;

                  const typeLabel = isArabic
                    ? item.typeAr
                    : item.typeEn;

                  const shadeLabel = isArabic
                    ? item.shadeAr
                    : item.shadeEn;

                  const shapeLabel = isArabic
                    ? item.eyeShapeAr
                    : item.eyeShapeEn;

                  const descLabel = isArabic
                    ? item.descAr
                    : item.descEn;

                  return (
                    <article
                      key={item.id}
                      className="group flex flex-col justify-between rounded-2xl border border-emerald-900/10 bg-white/95 p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-md dark:border-emerald-500/20 dark:bg-[#071810]/95 dark:hover:border-emerald-400/50 dark:hover:shadow-[0_0_30px_rgba(16,185,129,0.1)]"
                    >
                      <div>
                        {/* Swatch Header */}
                        <div className="mb-4 flex items-center justify-between gap-2 rounded-xl border border-emerald-900/10 bg-[#F1F4F2] p-3 dark:border-emerald-500/15 dark:bg-[#040D09]">
                          <div className="flex items-center gap-3">
                            <span
                              className="h-9 w-9 shrink-0 rounded-full border border-black/15 shadow-inner dark:border-white/20"
                              style={{
                                backgroundColor: item.accent,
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
                              onClick={() => setActiveItem(item)}
                              title={t.quickView}
                              className="rounded-lg p-1.5 text-slate-500 transition hover:bg-emerald-500/15 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-300"
                            >
                              <Eye className="h-4 w-4" />
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                toggleFavorite(item.id)
                              }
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
                                  isFav
                                    ? "currentColor"
                                    : "none"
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

                        <div className="mt-2.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {t.eyeShape}:{" "}

                          <span className="text-emerald-800 dark:text-emerald-300">
                            {shapeLabel}
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-emerald-900/10 pt-3.5 dark:border-emerald-500/15">
                        {item.price > 0 ? (
                          <div className="text-sm font-black text-emerald-700 dark:text-emerald-400">
                            {item.price}{" "}

                            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                              {t.currency}
                            </span>
                          </div>
                        ) : (
                          <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                            {t.freeGuide}
                          </span>
                        )}

                        {cartEntry ? (
                          <div className="flex items-center gap-1.5">
                            <div className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2 py-1 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQty(item.id, -1)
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
                                  updateQty(item.id, 1)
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
                                setCheckoutStep("bag");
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
                            onClick={() =>
                              addToCart(item, false)
                            }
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
      {activeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-emerald-900/15 bg-white p-6 shadow-2xl dark:border-emerald-500/25 dark:bg-[#071810]">
            <div className="flex items-start justify-between gap-4 border-b border-emerald-900/10 pb-4 dark:border-emerald-500/15">
              <div className="flex items-center gap-3">
                <span
                  className="h-11 w-11 shrink-0 rounded-full border border-black/15 dark:border-white/20"
                  style={{
                    backgroundColor: activeItem.accent,
                  }}
                />

                <div>
                  <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    {isArabic
                      ? activeItem.typeAr
                      : activeItem.typeEn}
                  </div>

                  <h3 className="text-base font-black text-[#071A2F] dark:text-white">
                    {isArabic
                      ? activeItem.nameAr
                      : activeItem.nameEn}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close modal"
                className="rounded-xl p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                {isArabic
                  ? activeItem.descAr
                  : activeItem.descEn}
              </p>

              <div className="rounded-xl bg-[#F1F4F2] p-3 dark:bg-[#040D09]">
                <span className="font-bold text-[#071A2F] dark:text-white">
                  {t.eyeShape}:{" "}
                </span>

                <span>
                  {isArabic
                    ? activeItem.eyeShapeAr
                    : activeItem.eyeShapeEn}
                </span>
              </div>

              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-emerald-900 dark:text-emerald-200">
                <span className="font-bold">
                  {t.proTip}:{" "}
                </span>

                <span>
                  {isArabic
                    ? activeItem.tipAr
                    : activeItem.tipEn}
                </span>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-emerald-900/10 pt-4 dark:border-emerald-500/15">
              <div className="text-sm font-black text-emerald-700 dark:text-emerald-400">
                {activeItem.price > 0
                  ? `${activeItem.price} ${t.currency}`
                  : t.freeGuide}
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart(activeItem, true);
                  setActiveItem(null);
                }}
                className="rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-2 text-xs font-bold text-white shadow-sm"
              >
                {t.addToBag}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cart & Checkout Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-md flex-col justify-between bg-white p-6 shadow-2xl dark:bg-[#071810]">
            <div className="flex items-center justify-between border-b border-emerald-900/10 pb-4 dark:border-emerald-500/15">
              <h3 className="text-base font-black text-[#071A2F] dark:text-white">
                {checkoutStep === "form"
                  ? t.checkoutTitle
                  : t.bagTitle}
              </h3>

              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close bag"
                className="rounded-xl p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="my-4 flex-1 overflow-y-auto">
              {checkoutStep === "success" && lastOrder ? (
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-center">
                  <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-emerald-600 dark:text-emerald-400" />

                  <h4 className="text-base font-black text-[#071A2F] dark:text-white">
                    {t.orderSuccessTitle}
                  </h4>

                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    {t.orderSuccessDesc}
                  </p>

                  <div className="mt-4 rounded-xl bg-white/80 p-3 text-xs dark:bg-[#040D09]">
                    <span className="font-bold">
                      {t.orderNumberLabel}{" "}
                    </span>

                    <span className="font-black text-emerald-700 dark:text-emerald-400">
                      {lastOrder.orderNumber}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setCheckoutStep("bag");
                      setIsCartOpen(false);
                    }}
                    className="mt-5 w-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 py-2.5 text-xs font-bold text-white"
                  >
                    {t.continueShopping}
                  </button>
                </div>
              ) : checkoutStep === "form" ? (
                <form
                  onSubmit={handleConfirmOrder}
                  className="space-y-3"
                >
                  {formError && (
                    <div className="rounded-xl bg-rose-500/10 p-3 text-xs font-bold text-rose-600 dark:text-rose-400">
                      {formError}
                    </div>
                  )}

                  <div className="relative">
                    <User className="pointer-events-none absolute top-3 h-4 w-4 text-slate-400 start-3" />

                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) =>
                        setCustomerName(e.target.value)
                      }
                      placeholder={t.namePlaceholder}
                      className="w-full rounded-xl border border-emerald-900/15 bg-[#F1F4F2] py-2.5 pe-3 ps-9 text-xs outline-none focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#040D09]"
                    />
                  </div>

                  <div className="relative">
                    <Phone className="pointer-events-none absolute top-3 h-4 w-4 text-slate-400 start-3" />

                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) =>
                        setPhone(e.target.value)
                      }
                      placeholder={t.phonePlaceholder}
                      className="w-full rounded-xl border border-emerald-900/15 bg-[#F1F4F2] py-2.5 pe-3 ps-9 text-xs outline-none focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#040D09]"
                    />
                  </div>

                  <div className="relative">
                    <MapPin className="pointer-events-none absolute top-3 h-4 w-4 text-slate-400 start-3" />

                    <input
                      type="text"
                      value={address}
                      onChange={(e) =>
                        setAddress(e.target.value)
                      }
                      placeholder={t.addressPlaceholder}
                      className="w-full rounded-xl border border-emerald-900/15 bg-[#F1F4F2] py-2.5 pe-3 ps-9 text-xs outline-none focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#040D09]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        setPaymentMethod("cod")
                      }
                      className={`flex items-center justify-center gap-2 rounded-xl border p-2.5 text-xs font-bold ${
                        paymentMethod === "cod"
                          ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                          : "border-emerald-900/15 dark:border-emerald-500/20"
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
                      className={`flex items-center justify-center gap-2 rounded-xl border p-2.5 text-xs font-bold ${
                        paymentMethod === "card"
                          ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                          : "border-emerald-900/15 dark:border-emerald-500/20"
                      }`}
                    >
                      <CreditCard className="h-4 w-4" />
                      <span>{t.cardLabel}</span>
                    </button>
                  </div>

                  <div className="flex gap-2 pt-3">
                    <button
                      type="button"
                      onClick={() =>
                        setCheckoutStep("bag")
                      }
                      className="rounded-full border border-emerald-900/15 px-4 py-2.5 text-xs font-bold dark:border-emerald-500/25"
                    >
                      {t.backToBag}
                    </button>

                    <button
                      type="submit"
                      className="flex-1 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 py-2.5 text-xs font-bold text-white shadow-md"
                    >
                      {t.confirmOrder}
                    </button>
                  </div>
                </form>
              ) : cart.length === 0 ? (
                <div className="py-16 text-center text-xs text-slate-500 dark:text-slate-400">
                  {t.emptyBag}
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map(({ item, qty }) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-900/10 bg-[#F1F4F2] p-3 dark:border-emerald-500/15 dark:bg-[#040D09]"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-[#071A2F] dark:text-white">
                          {isArabic
                            ? item.nameAr
                            : item.nameEn}
                        </div>

                        <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                          {item.price > 0
                            ? `${item.price * qty} ${t.currency}`
                            : t.freeGuide}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            updateQty(item.id, -1)
                          }
                          className="rounded-lg bg-white p-1 shadow-sm dark:bg-[#071810]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>

                        <span className="min-w-5 text-center text-xs font-bold">
                          {qty}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQty(item.id, 1)
                          }
                          className="rounded-lg bg-white p-1 shadow-sm dark:bg-[#071810]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(item.id)
                          }
                          className="rounded-lg p-1 text-rose-500 hover:bg-rose-500/10"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && checkoutStep === "bag" && (
              <div className="border-t border-emerald-900/10 pt-4 dark:border-emerald-500/15">
                <div className="mb-3 flex items-center justify-between text-xs font-bold">
                  <span>{t.subtotal}</span>

                  <span className="text-sm font-black text-emerald-700 dark:text-emerald-400">
                    {cartSubtotal} {t.currency}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setCheckoutStep("form")
                  }
                  className="w-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 py-3 text-xs font-bold text-white shadow-md"
                >
                  {t.continueToCheckout}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
