
"use client";

import React, {
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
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
  Droplets,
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
  SKINCARE_CATEGORIES,
  RAW_SKINCARE_ITEMS,
  type SkincareItem,
} from "../data/skincareData";

const PAGE_SIZE = 12;
const CART_STORAGE_KEY = "orvelia_skincare_cart_v2";
const FAV_STORAGE_KEY = "orvelia_skincare_fav_v1";

type SkinFilterKey = "all" | "oily" | "dry" | "sensitive" | "combo";

const SKIN_TYPE_FILTERS: {
  id: SkinFilterKey;
  ar: string;
  en: string;
  keywords: string[];
}[] = [
  { id: "all", ar: "الكل", en: "All", keywords: [] },
  { id: "oily", ar: "دهنية", en: "Oily", keywords: ["دهنية", "oily", "جميع"] },
  { id: "dry", ar: "جافة", en: "Dry", keywords: ["جافة", "dry", "جميع"] },
  {
    id: "sensitive",
    ar: "حساسة",
    en: "Sensitive",
    keywords: ["حساسة", "sensitive", "جميع"],
  },
  {
    id: "combo",
    ar: "مختلطة",
    en: "Combination",
    keywords: ["مختلطة", "combination", "جميع"],
  },
];

export interface SkincareCartEntry {
  item: SkincareItem;
  qty: number;
}

interface CartLine {
  id: string;
  qty: number;
}

interface SkincareOrderSummary {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: "cod" | "card";
  total: number;
  itemsCount: number;
}

/* ───────────── حسابات تتم مرة واحدة خارج الكومبوننت ───────────── */

const CATEGORY_MAP = Object.fromEntries(
  SKINCARE_CATEGORIES.map((c) => [c.id, c])
) as Record<string, (typeof SKINCARE_CATEGORIES)[number]>;

const ITEM_BY_ID = new Map(RAW_SKINCARE_ITEMS.map((i) => [i.id, i]));

const SEARCH_INDEX = new Map(
  RAW_SKINCARE_ITEMS.map((item) => [
    item.id,
    [
      item.nameAr,
      item.nameEn,
      item.typeAr,
      item.typeEn,
      item.ingredientAr,
      item.ingredientEn,
      item.skinTypeAr,
      item.skinTypeEn,
      item.descAr,
      item.descEn,
      item.tipAr,
      item.tipEn,
      ...item.categories.map((id) => {
        const c = CATEGORY_MAP[id];
        return c ? `${c.ar} ${c.en}` : "";
      }),
    ]
      .join(" ")
      .toLowerCase(),
  ])
);

function interleaveByType(items: SkincareItem[]) {
  const groups = new Map<string, SkincareItem[]>();

  for (const it of items) {
    const g = groups.get(it.typeEn);
    if (g) g.push(it);
    else groups.set(it.typeEn, [it]);
  }

  const lists = [...groups.values()];
  const max = Math.max(...lists.map((l) => l.length));
  const out: SkincareItem[] = [];

  for (let i = 0; i < max; i++) {
    for (const l of lists) {
      if (i < l.length) out.push(l[i]);
    }
  }

  return out;
}

const FEATURED_ITEMS = interleaveByType(RAW_SKINCARE_ITEMS);

const COLLATOR_AR = new Intl.Collator("ar");
const COLLATOR_EN = new Intl.Collator("en");

function getPageList(current: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages = new Set([1, total, current - 1, current, current + 1]);

  const sorted = [...pages]
    .filter((p) => p >= 1 && p <= total)
    .sort((a, b) => a - b);

  const out: (number | "…")[] = [];

  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push("…");
    out.push(p);
  });

  return out;
}

/* ───────────── Props الخاصة بالمسار ───────────── */

interface SkincareCatalogProps {
  initialCategory: string;
}

export default function SkincareCatalog({
  initialCategory,
}: SkincareCatalogProps) {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  /* ───────────── حالات الفلاتر ───────────── */

  const [selectedCategory, setSelectedCategory] =
    useState<string>(initialCategory);

  const [selectedSkin, setSelectedSkin] =
    useState<SkinFilterKey>("all");

  const [searchQuery, setSearchQuery] = useState<string>("");

  const [sortBy, setSortBy] = useState<string>("featured");

  const [currentPage, setCurrentPage] = useState<number>(1);

  /* ───────────── حالات السلة والمفضلة ───────────── */

  const [favorites, setFavorites] = useState<string[]>([]);
  const [cartLines, setCartLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState<boolean>(false);

  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  const [checkoutStep, setCheckoutStep] = useState<
    "bag" | "form" | "success"
  >("bag");

  const [activeItem, setActiveItem] = useState<SkincareItem | null>(null);

  const [customerName, setCustomerName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [address, setAddress] = useState<string>("");

  const [paymentMethod, setPaymentMethod] =
    useState<"cod" | "card">("cod");

  const [formError, setFormError] = useState<string>("");

  const [lastOrder, setLastOrder] =
    useState<SkincareOrderSummary | null>(null);

  const deferredQuery = useDeferredValue(searchQuery);

  /* ───────────── مزامنة القسم مع الرابط ───────────── */

  useEffect(() => {
    const categoryExists = SKINCARE_CATEGORIES.some(
      (category) => category.id === initialCategory
    );

    setSelectedCategory(
      categoryExists ? initialCategory : "all-skincare"
    );

    setSelectedSkin("all");
    setSearchQuery("");
    setSortBy("featured");
    setCurrentPage(1);
  }, [initialCategory]);

  /* ───────────── تحميل السلة والمفضلة ───────────── */

  useEffect(() => {
    try {
      const f = window.localStorage.getItem(FAV_STORAGE_KEY);

      if (f) {
        setFavorites(JSON.parse(f));
      }

      const c = window.localStorage.getItem(CART_STORAGE_KEY);

      if (c) {
        setCartLines(JSON.parse(c));
      }
    } catch {
      // ignore corrupted storage
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    try {
      window.localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cartLines)
      );
    } catch {
      // ignore storage quota errors
    }
  }, [cartLines, hydrated]);

  useEffect(() => {
    if (!hydrated) return;

    try {
      window.localStorage.setItem(
        FAV_STORAGE_KEY,
        JSON.stringify(favorites)
      );
    } catch {
      // ignore storage quota errors
    }
  }, [favorites, hydrated]);

  /* ───────────── بيانات السلة المشتقة ───────────── */

  const cart: SkincareCartEntry[] = useMemo(
    () =>
      cartLines.flatMap((l) => {
        const item = ITEM_BY_ID.get(l.id);
        return item ? [{ item, qty: l.qty }] : [];
      }),
    [cartLines]
  );

  /* ───────────── النصوص والترجمة ───────────── */

  const t = {
    brand: isArabic ? "البشرة والعناية • أورفيليا" : "SKINCARE • ORVELIA",

    tagline: isArabic
      ? "منتجات العناية اليومية، السيروم، واقي الشمس، الروتين الصباحي والليلي، واختيار المنتجات حسب نوع البشرة"
      : "Daily skincare essentials, serums, sunscreen, morning & night routines & skin-type selection",

    searchPlaceholder: isArabic
      ? "ابحثي بالغسول، السيروم، واقي الشمس، الهالات، أو نوع البشرة..."
      : "Search cleanser, serum, sunscreen, dark circles, or skin type...",

    sortLabel: isArabic ? "الترتيب:" : "Sort:",
    sortFeatured: isArabic ? "المميزة" : "Featured",
    sortPriceAsc: isArabic ? "السعر: الأقل إلى الأعلى" : "Price: Low to High",
    sortPriceDesc: isArabic ? "السعر: الأعلى إلى الأقل" : "Price: High to Low",
    sortName: isArabic ? "الاسم أبجدياً" : "Name A–Z",

    allCategories: isArabic ? "أقسام العناية بالبشرة" : "Skincare Categories",
    skinBarLabel: isArabic ? "نوع البشرة:" : "Skin Type:",

    ingredient: isArabic ? "المكونات الفعالة" : "Key Actives",
    skinType: isArabic ? "مناسب لبشرة" : "Suitable For",
    proTip: isArabic ? "طريقة الاستخدام" : "How to Use",

    addToBag: isArabic ? "أضيفي للشراء" : "Add to Buy",
    buyNow: isArabic ? "اشتري الآن" : "Buy Now",
    quickView: isArabic ? "معاينة سريعة" : "Quick View",
    favorite: isArabic ? "المفضلة" : "Favorite",

    bagTitle: isArabic ? "حقيبة الشراء" : "Purchase Bag",
    checkoutTitle: isArabic ? "بيانات التوصيل والطلب" : "Delivery & Checkout",

    emptyBag: isArabic
      ? "حقيبة الشراء فارغة حالياً. اختاري أي منتج عناية لإضافته."
      : "Your purchase bag is empty. Add any skincare item to buy.",

    subtotal: isArabic ? "الإجمالي المستحق" : "Total Due",

    continueToCheckout: isArabic
      ? "متابعة لإتمام الشراء"
      : "Continue to Checkout",

    backToBag: isArabic ? "العودة للحقيبة" : "Back to Bag",

    confirmOrder: isArabic ? "تأكيد وإرسال الطلب" : "Confirm & Place Order",

    namePlaceholder: isArabic ? "الاسم الكامل" : "Full Name",
    phonePlaceholder: isArabic ? "رقم الهاتف / واتساب" : "Phone / WhatsApp",

    addressPlaceholder: isArabic
      ? "المدينة، الحي، والشارع بالتفصيل"
      : "City, district, and street address",

    codLabel: isArabic ? "الدفع عند الاستلام" : "Cash on Delivery",
    cardLabel: isArabic ? "بطاقة / تحويل إلكتروني" : "Card / Transfer",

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
    continueShopping: isArabic ? "متابعة الاستعراض" : "Continue Browsing",

    currency: isArabic ? "ر.س" : "SAR",

    prev: isArabic ? "السابق" : "Prev",
    next: isArabic ? "التالي" : "Next",

    noResultsTitle: isArabic
      ? "لا توجد منتجات مطابقة لبحثكِ"
      : "No matching skincare products found",

    noResultsDesc: isArabic
      ? "جرّبي تغيير كلمة البحث أو اختيار نوع بشرة أو قسم آخر."
      : "Try clearing your search, changing skin type, or selecting another category.",

    resetFilters: isArabic ? "إعادة ضبط الفلاتر" : "Reset Filters",
  };

  /* ───────────── تجميع الأقسام ───────────── */

  const groupedCategories = useMemo(() => {
    const groups: {
      groupLabel: string;
      items: typeof SKINCARE_CATEGORIES;
    }[] = [];

    const seen = new Map<
      string,
      { groupLabel: string; items: typeof SKINCARE_CATEGORIES }
    >();

    for (const cat of SKINCARE_CATEGORIES) {
      const key = isArabic ? cat.groupAr : cat.groupEn;

      if (!seen.has(key)) {
        const groupObj = {
          groupLabel: key,
          items: [] as typeof SKINCARE_CATEGORIES,
        };

        seen.set(key, groupObj);
        groups.push(groupObj);
      }

      seen.get(key)!.items.push(cat);
    }

    return groups;
  }, [isArabic]);

  /* ───────────── فلترة المنتجات ───────────── */

  const filteredItems = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();

    const skinFilter = SKIN_TYPE_FILTERS.find(
      (s) => s.id === selectedSkin
    );

    let source: SkincareItem[] = FEATURED_ITEMS;

    if (sortBy === "price-asc") {
      source = [...RAW_SKINCARE_ITEMS].sort(
        (a, b) => a.price - b.price
      );
    } else if (sortBy === "price-desc") {
      source = [...RAW_SKINCARE_ITEMS].sort(
        (a, b) => b.price - a.price
      );
    } else if (sortBy === "name") {
      const col = isArabic ? COLLATOR_AR : COLLATOR_EN;

      source = [...RAW_SKINCARE_ITEMS].sort((a, b) =>
        isArabic
          ? col.compare(a.nameAr, b.nameAr)
          : col.compare(a.nameEn, b.nameEn)
      );
    }

    return source.filter((item) => {
      if (
        selectedCategory !== "all-skincare" &&
        !item.categories.includes(selectedCategory)
      ) {
        return false;
      }

      if (skinFilter && skinFilter.id !== "all") {
        const hay = `${item.skinTypeAr} ${item.skinTypeEn}`.toLowerCase();

        if (
          !skinFilter.keywords.some((kw) =>
            hay.includes(kw.toLowerCase())
          )
        ) {
          return false;
        }
      }

      return !q || SEARCH_INDEX.get(item.id)!.includes(q);
    });
  }, [selectedCategory, selectedSkin, deferredQuery, sortBy, isArabic]);

  /* ───────────── تقسيم الصفحات ───────────── */

  const totalPages = Math.max(
    1,
    Math.ceil(filteredItems.length / PAGE_SIZE)
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredItems.slice(start, start + PAGE_SIZE);
  }, [filteredItems, safePage]);

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [safePage]);

  /* ───────────── وظائف الفلاتر ───────────── */

  const handleSelectCategory = (catId: string) => {
    setSelectedCategory(catId);
    setCurrentPage(1);
  };

  const handleSelectSkin = (skinId: SkinFilterKey) => {
    setSelectedSkin(skinId);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all-skincare");
    setSelectedSkin("all");
    setSortBy("featured");
    setCurrentPage(1);
  };

  const handleSearchChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleSortChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setSortBy(e.target.value);
    setCurrentPage(1);
  };

  /* ───────────── المفضلة ───────────── */

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  };

  /* ───────────── السلة ───────────── */

  const addToCart = (item: SkincareItem, openDrawer = false) => {
    setCheckoutStep("bag");
    setFormError("");

    setCartLines((prev) =>
      prev.some((l) => l.id === item.id)
        ? prev.map((l) =>
            l.id === item.id ? { ...l, qty: l.qty + 1 } : l
          )
        : [...prev, { id: item.id, qty: 1 }]
    );

    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const updateQty = (id: string, delta: number) => {
    setCartLines((prev) =>
      prev
        .map((l) =>
          l.id === id ? { ...l, qty: l.qty + delta } : l
        )
        .filter((l) => l.qty > 0)
    );
  };

  const removeFromCart = (id: string) => {
    setCartLines((prev) => prev.filter((l) => l.id !== id));
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.qty, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce(
        (sum, entry) => sum + entry.item.price * entry.qty,
        0
      ),
    [cart]
  );

  /* ───────────── تأكيد الطلب ───────────── */

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError(t.requiredFieldsError);
      return;
    }

    const orderSummary: SkincareOrderSummary = {
      orderNumber: `SKIN-${Math.floor(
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
    setCartLines([]);
    setFormError("");
    setCheckoutStep("success");
  };

  const activeCategoryObj =
    CATEGORY_MAP[selectedCategory] || SKINCARE_CATEGORIES[0];

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      lang={language}
      className="min-h-screen bg-[#F1F4F2] text-[#071A2F] transition-colors duration-500 selection:bg-emerald-500/25 selection:text-emerald-800 dark:bg-[#030906] dark:text-white dark:selection:bg-emerald-500/30 dark:selection:text-emerald-200"
    >
      <header className="sticky top-0 z-30 border-b border-emerald-900/10 bg-white/85 backdrop-blur-xl transition-colors duration-300 dark:border-emerald-500/15 dark:bg-[#06110C]/90">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 py-4 md:px-10">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/15 to-teal-500/10 text-emerald-700 shadow-sm dark:border-emerald-400/25 dark:text-emerald-400">
              <Droplets className="h-5 w-5" />
            </div>

            <div>
              <h1 className="text-lg font-black tracking-tight text-[#071A2F] dark:text-white sm:text-xl">
                {t.brand}
              </h1>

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

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-5 py-8 md:px-10 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <div className="rounded-2xl border border-emerald-900/10 bg-white/90 p-4 shadow-sm backdrop-blur-md dark:border-emerald-500/20 dark:bg-[#071810]/90 lg:sticky lg:top-36 lg:max-h-[calc(100vh-10.5rem)] lg:overflow-y-auto">
            <div className="mb-3 flex items-center justify-between border-b border-emerald-900/10 pb-3 dark:border-emerald-500/15">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
                <Layers className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>{t.allCategories}</span>
              </div>

              {selectedCategory !== "all-skincare" && (
                <button
                  type="button"
                  onClick={() => handleSelectCategory("all-skincare")}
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
                          className={`flex w-full items-center rounded-xl px-3 py-2 text-xs transition ${
                            active
                              ? "border border-emerald-500/40 bg-emerald-500/15 font-bold text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-500/20 dark:text-emerald-300"
                              : "border border-transparent text-slate-700 hover:bg-emerald-500/10 hover:text-emerald-900 dark:text-slate-300 dark:hover:bg-emerald-950/60 dark:hover:text-white"
                          }`}
                        >
                          <span className="truncate text-start">
                            {isArabic ? cat.ar : cat.en}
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

        <main className="lg:col-span-9">
          <div className="mb-4 flex flex-wrap items-center gap-3 rounded-2xl border border-emerald-900/10 bg-white/90 px-5 py-4 shadow-sm backdrop-blur-md dark:border-emerald-500/20 dark:bg-[#071810]/90">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />

              <h2 className="text-base font-black text-[#071A2F] dark:text-white">
                {isArabic ? activeCategoryObj.ar : activeCategoryObj.en}
              </h2>
            </div>
          </div>

          <div className="mb-6 flex flex-wrap items-center gap-2 rounded-2xl border border-emerald-900/10 bg-white/90 px-4 py-3 shadow-sm backdrop-blur-md dark:border-emerald-500/20 dark:bg-[#071810]/90">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              {t.skinBarLabel}
            </span>

            <div className="flex flex-wrap items-center gap-1.5">
              {SKIN_TYPE_FILTERS.map((skin) => {
                const active = selectedSkin === skin.id;

                return (
                  <button
                    key={skin.id}
                    type="button"
                    onClick={() => handleSelectSkin(skin.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      active
                        ? "bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-sm"
                        : "border border-emerald-900/15 bg-[#F1F4F2] text-slate-700 hover:border-emerald-500/40 dark:border-emerald-500/20 dark:bg-[#040D09] dark:text-slate-300"
                    }`}
                  >
                    {isArabic ? skin.ar : skin.en}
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

                  const title = isArabic ? item.nameAr : item.nameEn;
                  const typeLabel = isArabic ? item.typeAr : item.typeEn;

                  const ingredientLabel = isArabic
                    ? item.ingredientAr
                    : item.ingredientEn;

                  const skinLabel = isArabic
                    ? item.skinTypeAr
                    : item.skinTypeEn;

                  const descLabel = isArabic
                    ? item.descAr
                    : item.descEn;

                  return (
                    <article
                      key={item.id}
                      className="group flex flex-col justify-between rounded-2xl border border-emerald-900/10 bg-white/95 p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-md dark:border-emerald-500/20 dark:bg-[#071810]/95 dark:hover:border-emerald-400/50 dark:hover:shadow-[0_0_30px_rgba(16,185,129,0.1)]"
                    >
                      <div>
                        <div className="mb-4 flex items-center justify-between gap-2 rounded-xl border border-emerald-900/10 bg-[#F1F4F2] p-3 dark:border-emerald-500/15 dark:bg-[#040D09]">
                          <div className="flex items-center gap-3">
                            <span
                              className="h-9 w-9 shrink-0 rounded-full border border-black/15 shadow-inner dark:border-white/20"
                              style={{ backgroundColor: item.accent }}
                            />

                            <div className="min-w-0">
                              <div className="truncate text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                                {typeLabel}
                              </div>

                              <div className="truncate text-xs text-slate-600 dark:text-slate-300">
                                {t.ingredient}: {ingredientLabel}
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
                              onClick={() => toggleFavorite(item.id)}
                              title={t.favorite}
                              className={`rounded-lg p-1.5 transition hover:bg-emerald-500/15 ${
                                isFav
                                  ? "text-rose-500"
                                  : "text-slate-500 hover:text-rose-500 dark:text-slate-400"
                              }`}
                            >
                              <Heart
                                className="h-4 w-4"
                                fill={isFav ? "currentColor" : "none"}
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
                          {t.skinType}:{" "}
                          <span className="text-emerald-800 dark:text-emerald-300">
                            {skinLabel}
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-emerald-900/10 pt-3.5 dark:border-emerald-500/15">
                        <div className="text-sm font-black text-emerald-700 dark:text-emerald-400">
                          {item.price}{" "}
                          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {t.currency}
                          </span>
                        </div>

                        {cartEntry ? (
                          <div className="flex items-center gap-1.5">
                            <div className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2 py-1 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, -1)}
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
                                onClick={() => updateQty(item.id, 1)}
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
                            onClick={() => addToCart(item, false)}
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

              {totalPages > 1 && (
                <div className="mt-8 flex flex-wrap items-center justify-center rounded-2xl border border-emerald-900/10 bg-white/90 px-5 py-3.5 shadow-sm dark:border-emerald-500/20 dark:bg-[#071810]/90">
                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => setCurrentPage(safePage - 1)}
                      className="inline-flex items-center gap-1 rounded-xl border border-emerald-900/15 bg-[#F1F4F2] px-3 py-1.5 text-xs font-semibold text-[#071A2F] transition hover:border-emerald-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-emerald-500/20 dark:bg-[#040D09] dark:text-white"
                    >
                      {isArabic ? (
                        <ChevronRight className="h-4 w-4" />
                      ) : (
                        <ChevronLeft className="h-4 w-4" />
                      )}

                      <span className="hidden sm:inline">{t.prev}</span>
                    </button>

                    {getPageList(safePage, totalPages).map((p, i) =>
                      p === "…" ? (
                        <span
                          key={`dots-${i}`}
                          className="px-1 text-xs text-slate-400"
                        >
                          …
                        </span>
                      ) : (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setCurrentPage(p)}
                          className={`min-w-8 rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                            p === safePage
                              ? "bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-sm"
                              : "border border-emerald-900/15 bg-[#F1F4F2] text-[#071A2F] hover:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#040D09] dark:text-white"
                          }`}
                        >
                          {p}
                        </button>
                      )
                    )}

                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => setCurrentPage(safePage + 1)}
                      className="inline-flex items-center gap-1 rounded-xl border border-emerald-900/15 bg-[#F1F4F2] px-3 py-1.5 text-xs font-semibold text-[#071A2F] transition hover:border-emerald-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-emerald-500/20 dark:bg-[#040D09] dark:text-white"
                    >
                      <span className="hidden sm:inline">{t.next}</span>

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

      {activeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-emerald-900/15 bg-white p-6 shadow-2xl dark:border-emerald-500/25 dark:bg-[#071810]">
            <div className="flex items-start justify-between gap-4 border-b border-emerald-900/10 pb-4 dark:border-emerald-500/15">
              <div className="flex items-center gap-3">
                <span
                  className="h-11 w-11 shrink-0 rounded-full border border-black/15 dark:border-white/20"
                  style={{ backgroundColor: activeItem.accent }}
                />

                <div>
                  <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    {isArabic ? activeItem.typeAr : activeItem.typeEn}
                  </div>

                  <h3 className="text-base font-black text-[#071A2F] dark:text-white">
                    {isArabic ? activeItem.nameAr : activeItem.nameEn}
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
              <p>{isArabic ? activeItem.descAr : activeItem.descEn}</p>

              <div className="rounded-xl bg-[#F1F4F2] p-3 dark:bg-[#040D09]">
                <span className="font-bold text-[#071A2F] dark:text-white">
                  {t.skinType}:{" "}
                </span>

                <span>
                  {isArabic
                    ? activeItem.skinTypeAr
                    : activeItem.skinTypeEn}
                </span>
              </div>

              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-emerald-900 dark:text-emerald-200">
                <span className="font-bold">{t.proTip}: </span>

                <span>
                  {isArabic ? activeItem.tipAr : activeItem.tipEn}
                </span>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-emerald-900/10 pt-4 dark:border-emerald-500/15">
              <div className="text-sm font-black text-emerald-700 dark:text-emerald-400">
                {activeItem.price} {t.currency}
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

      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-md flex-col justify-between bg-white p-6 shadow-2xl dark:bg-[#071810]">
            <div className="flex items-center justify-between border-b border-emerald-900/10 pb-4 dark:border-emerald-500/15">
              <h3 className="text-base font-black text-[#071A2F] dark:text-white">
                {checkoutStep === "form" ? t.checkoutTitle : t.bagTitle}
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
                <form onSubmit={handleConfirmOrder} className="space-y-3">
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
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={t.namePlaceholder}
                      className="w-full rounded-xl border border-emerald-900/15 bg-[#F1F4F2] py-2.5 pe-3 ps-9 text-xs outline-none focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#040D09]"
                    />
                  </div>

                  <div className="relative">
                    <Phone className="pointer-events-none absolute top-3 h-4 w-4 text-slate-400 start-3" />

                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.phonePlaceholder}
                      className="w-full rounded-xl border border-emerald-900/15 bg-[#F1F4F2] py-2.5 pe-3 ps-9 text-xs outline-none focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#040D09]"
                    />
                  </div>

                  <div className="relative">
                    <MapPin className="pointer-events-none absolute top-3 h-4 w-4 text-slate-400 start-3" />

                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={t.addressPlaceholder}
                      className="w-full rounded-xl border border-emerald-900/15 bg-[#F1F4F2] py-2.5 pe-3 ps-9 text-xs outline-none focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#040D09]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("cod")}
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
                      onClick={() => setPaymentMethod("card")}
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
                      onClick={() => setCheckoutStep("bag")}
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
                          {isArabic ? item.nameAr : item.nameEn}
                        </div>

                        <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                          {item.price * qty} {t.currency}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          className="rounded-lg bg-white p-1 shadow-sm dark:bg-[#071810]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>

                        <span className="min-w-5 text-center text-xs font-bold">
                          {qty}
                        </span>

                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          className="rounded-lg bg-white p-1 shadow-sm dark:bg-[#071810]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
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
                  onClick={() => setCheckoutStep("form")}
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
