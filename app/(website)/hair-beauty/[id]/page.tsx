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
  Check,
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
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import { useLanguage } from "@/app/context/LanguageContext";

const PAGE_SIZE = 12;
const CART_STORAGE_KEY = "orvelia_hair_beauty_cart_v1";
const FAV_STORAGE_KEY = "orvelia_hair_beauty_fav_v1";

export interface CategoryItem {
  id: string;
  ar: string;
  en: string;
  groupAr: string;
  groupEn: string;
}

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

// تصنيفات قسم الشعر والجمال
export const HAIR_CATEGORIES: CategoryItem[] = [
  { id: "all-hair", ar: "كل منتجات الشعر والجمال", en: "All Hair & Beauty", groupAr: "عام", groupEn: "General" },
  { id: "hair-color-tryon", ar: "تجربة ألوان الشعر", en: "Hair Color Try-On", groupAr: "التجربة الافتراضية", groupEn: "Virtual Try-On" },
  { id: "hairstyle-tryon", ar: "تجربة قصات الشعر", en: "Hairstyle Try-On", groupAr: "التجربة الافتراضية", groupEn: "Virtual Try-On" },
  { id: "long-hairstyles", ar: "الشعر الطويل", en: "Long Hairstyles", groupAr: "قصات وتسريحات الشعر", groupEn: "Hairstyles" },
  { id: "short-hairstyles", ar: "الشعر القصير", en: "Short Hairstyles", groupAr: "قصات وتسريحات الشعر", groupEn: "Hairstyles" },
  { id: "curly-hairstyles", ar: "الشعر الكيرلي", en: "Curly Hairstyles", groupAr: "قصات وتسريحات الشعر", groupEn: "Hairstyles" },
  { id: "wavy-hairstyles", ar: "الشعر المموج", en: "Wavy Hairstyles", groupAr: "قصات وتسريحات الشعر", groupEn: "Hairstyles" },
  { id: "straight-hairstyles", ar: "الشعر الناعم", en: "Straight Hairstyles", groupAr: "قصات وتسريحات الشعر", groupEn: "Hairstyles" },
  { id: "blonde-colors", ar: "ألوان الشعر الأشقر", en: "Blonde Hair Colors", groupAr: "ألوان وصبغات الشعر", groupEn: "Hair Colors" },
  { id: "brown-colors", ar: "ألوان الشعر البني", en: "Brown Hair Colors", groupAr: "ألوان وصبغات الشعر", groupEn: "Hair Colors" },
  { id: "black-colors", ar: "ألوان الشعر الأسود", en: "Black Hair Colors", groupAr: "ألوان وصبغات الشعر", groupEn: "Hair Colors" },
  { id: "red-colors", ar: "ألوان الشعر الأحمر", en: "Red Hair Colors", groupAr: "ألوان وصبغات الشعر", groupEn: "Hair Colors" },
  { id: "gray-colors", ar: "ألوان الشعر الرمادي", en: "Gray Hair Colors", groupAr: "ألوان وصبغات الشعر", groupEn: "Hair Colors" },
  { id: "shampoo", ar: "الشامبو", en: "Shampoo", groupAr: "العناية بالشعر", groupEn: "Hair Care" },
  { id: "conditioner", ar: "البلسم", en: "Conditioner", groupAr: "العناية بالشعر", groupEn: "Hair Care" },
  { id: "hair-masks", ar: "ماسك الشعر", en: "Hair Masks", groupAr: "العناية بالشعر", groupEn: "Hair Care" },
  { id: "hair-oils", ar: "زيوت الشعر", en: "Hair Oils", groupAr: "العناية بالشعر", groupEn: "Hair Care" },
  { id: "hair-serum", ar: "سيروم الشعر", en: "Hair Serum", groupAr: "العناية بالشعر", groupEn: "Hair Care" },
  { id: "scalp-care", ar: "العناية بفروة الرأس", en: "Scalp Care", groupAr: "العناية بالشعر", groupEn: "Hair Care" },
  { id: "styling-tools", ar: "أدوات تصفيف الشعر", en: "Hair Styling Tools", groupAr: "الأدوات والإكسسوارات", groupEn: "Tools & Accessories" },
  { id: "hair-accessories", ar: "إكسسوارات الشعر", en: "Hair Accessories", groupAr: "الأدوات والإكسسوارات", groupEn: "Tools & Accessories" },
];

// كتالوج منتجات الشعر والجمال (يمكنكِ استيراده من ملف خارجي إذا رغبتِ)
export const RAW_HAIR_CATALOG: ProductItem[] = [
  {
    id: "hb-001",
    categories: ["hair-color-tryon", "blonde-colors"],
    typeAr: "صبغة شعر فاخرة",
    typeEn: "Luxury Hair Dye",
    shadeAr: "أشقر بلاتيني ذهبي",
    shadeEn: "Golden Platinum Blonde",
    nameAr: "صبغة أورفيليا أشقر بلاتيني خالية من الأمونيا",
    nameEn: "Orvelia Ammonia-Free Platinum Blonde Dye",
    descAr: "لون أشقر مشرق مع تقنية التجربة الافتراضية الفورية وترطيب بزيت الأرغان.",
    descEn: "Luminous blonde shade with instant virtual try-on and argan oil hydration.",
    price: 95,
    accent: "#E6C786",
  },
  {
    id: "hb-002",
    categories: ["hair-color-tryon", "brown-colors"],
    typeAr: "صبغة شعر مغذية",
    typeEn: "Nourishing Hair Color",
    shadeAr: "بني شوكولاتة دافئ",
    shadeEn: "Warm Chocolate Brown",
    nameAr: "صبغة شوكولاتة كشمير الغنية بالكيراتين",
    nameEn: "Cashmere Chocolate Keratin Hair Color",
    descAr: "تغطية كاملة للشيب ولمعان طبيعي يدوم حتى 8 أسابيع.",
    descEn: "Full gray coverage with natural shine lasting up to 8 weeks.",
    price: 89,
    accent: "#5C3A21",
  },
  {
    id: "hb-003",
    categories: ["hair-color-tryon", "black-colors"],
    typeAr: "صبغة شعر مكثفة",
    typeEn: "Intense Hair Dye",
    shadeAr: "أسود فاحم مخملي",
    shadeEn: "Velvet Jet Black",
    nameAr: "صبغة أسود الليل الملكي بلمعة الحرير",
    nameEn: "Royal Midnight Silk-Shine Black Dye",
    descAr: "لون أسود عميق يغلف الشعرة بطبقة حماية ضد الجفاف والتقصف.",
    descEn: "Deep jet-black pigment wrapping strands in anti-frizz silk protection.",
    price: 85,
    accent: "#161618",
  },
  {
    id: "hb-004",
    categories: ["hair-color-tryon", "red-colors"],
    typeAr: "صبغة شعر جريئة",
    typeEn: "Vibrant Hair Color",
    shadeAr: "أحمر ياقوتي برغندي",
    shadeEn: "Ruby Burgundy Red",
    nameAr: "صبغة الأحمر الياقوتي المشع مضادة للبهتان",
    nameEn: "Radiant Ruby Red Anti-Fade Formula",
    descAr: "صبغة غنية بمضادات الأكسدة للحفاظ على حيوية اللون الأحمر.",
    descEn: "Antioxidant-rich pigment engineered to lock in vibrant red tones.",
    price: 98,
    accent: "#8E1B2B",
  },
  {
    id: "hb-005",
    categories: ["hair-color-tryon", "gray-colors"],
    typeAr: "تونر وصبغة فضية",
    typeEn: "Silver Toner & Dye",
    shadeAr: "رمادي فضي دخاني",
    shadeEn: "Smoky Silver Gray",
    nameAr: "صبغة فضي دخاني معدني بلمسة عصرية",
    nameEn: "Metallic Smoky Gray Modern Tint",
    descAr: "لون رمادي متوازن يعادل الدرجات الصفراء ويمنح مظهراً عصرياً.",
    descEn: "Balanced ash-silver tone neutralizing brassiness for a sleek finish.",
    price: 105,
    accent: "#9BA3AE",
  },
  {
    id: "hb-006",
    categories: ["hairstyle-tryon", "long-hairstyles"],
    typeAr: "إكستنشن شعر طبيعي",
    typeEn: "Natural Hair Extensions",
    shadeAr: "بني كستنائي طويل (24 إنش)",
    shadeEn: "Chestnut Brown Long (24 in)",
    nameAr: "خصلات شعر طبيعي طويلة بكليبسات مخفية",
    nameEn: "Seamless Clip-In Long Natural Hair Extensions",
    descAr: "تمنحكِ طولاً وكثافة فورية مع إمكانية التصفيف الحراري وتجربة القصة افتراضياً.",
    descEn: "Instant length and volume, heat-stylable and compatible with virtual try-on.",
    price: 420,
    accent: "#6B442A",
  },
  {
    id: "hb-007",
    categories: ["hairstyle-tryon", "short-hairstyles"],
    typeAr: "باروكة قصة بوب",
    typeEn: "Bob Cut Wig",
    shadeAr: "أسود طبيعي قصير",
    shadeEn: "Natural Black Short Bob",
    nameAr: "قصة بوب فرنسية قصيرة بدانتيل أمامي غير مرئي",
    nameEn: "French Bob Lace-Front Natural Wig",
    descAr: "تصميم خفيف الوزن بمظهر فروة رأس طبيعية 100%.",
    descEn: "Lightweight breathable cap with 100% natural hairline illusion.",
    price: 380,
    accent: "#232020",
  },
  {
    id: "hb-008",
    categories: ["curly-hairstyles", "hair-masks"],
    typeAr: "كريم وماسك تحديد الكيرلي",
    typeEn: "Curl Defining Mask",
    shadeAr: "زبدة الشيا وجوز الهند",
    shadeEn: "Shea & Coconut Blend",
    nameAr: "ماسك تعريف الشعر الكيرلي وتقليل الهيشان",
    nameEn: "Deep Curl Definition & Anti-Frizz Mask",
    descAr: "يرطب الخصلات الكيرلي بعمق ويحدد التموجات دون إثقال الشعر.",
    descEn: "Deeply hydrates coils and defines bounce without weighing hair down.",
    price: 115,
    accent: "#D9B382",
  },
  {
    id: "hb-009",
    categories: ["wavy-hairstyles", "hair-serum"],
    typeAr: "بخاخ وسيروم التموجات",
    typeEn: "Wave Enhancing Serum",
    shadeAr: "مستخلص ملح البحر واللؤلؤ",
    shadeEn: "Sea Pearl Extract",
    nameAr: "سيروم التموجات الشاطئية بلمعة اللؤلؤ",
    nameEn: "Pearl-Infused Beach Waves Styling Serum",
    descAr: "يبرز تموجات الشعر الطبيعية ويمنحه ملمساً ناعماً ومرناً طوال اليوم.",
    descEn: "Enhances natural S-waves with soft, touchable hold all day.",
    price: 92,
    accent: "#76B5C5",
  },
  {
    id: "hb-010",
    categories: ["straight-hairstyles", "hair-serum"],
    typeAr: "سيروم التنعيم الحراري",
    typeEn: "Sleek Straightening Serum",
    shadeAr: "كيراتين وحرير سائل",
    shadeEn: "Liquid Silk & Keratin",
    nameAr: "سيروم الانسيابية الفائقة للشعر الناعم",
    nameEn: "Glass-Hair Ultra Sleek Keratin Serum",
    descAr: "يحمي من حرارة المكواة حتى 230 درجة مئوية ويمنح نعومة كالحرير.",
    descEn: "Heat shield up to 230°C delivering mirror-like sleek straight hair.",
    price: 110,
    accent: "#C5A059",
  },
  {
    id: "hb-011",
    categories: ["shampoo", "scalp-care"],
    typeAr: "شامبو خالي من السلفات",
    typeEn: "Sulfate-Free Shampoo",
    shadeAr: "إكليل الجبل والنعناع",
    shadeEn: "Rosemary & Mint",
    nameAr: "شامبو إكليل الجبل لتنقية فروة الرأس وتقوية الجذور",
    nameEn: "Rosemary & Mint Scalp Purifying Shampoo",
    descAr: "ينظف بلطف ويعزز الدورة الدموية في فروة الرأس لنمو صحي.",
    descEn: "Gently cleanses while stimulating scalp circulation for healthy growth.",
    price: 78,
    accent: "#2E7D5B",
  },
  {
    id: "hb-012",
    categories: ["conditioner"],
    typeAr: "بلسم مرطب عميق",
    typeEn: "Deep Moisture Conditioner",
    shadeAr: "حليب اللوز والعسل",
    shadeEn: "Almond Milk & Honey",
    nameAr: "بلسم فك التشابك وتنعيم الألياف التالفة",
    nameEn: "Detangling Repair Almond & Honey Conditioner",
    descAr: "يعيد المرونة للشعر الجاف ويسهل التمشيط الفوري دون تكسر.",
    descEn: "Restores elasticity to dry strands for effortless, breakage-free combing.",
    price: 82,
    accent: "#E3C18D",
  },
  {
    id: "hb-013",
    categories: ["hair-oils", "scalp-care"],
    typeAr: "زيت علاجي مركز",
    typeEn: "Concentrated Treatment Oil",
    shadeAr: "أرغان مغربي نقي 100%",
    shadeEn: "100% Pure Moroccan Argan",
    nameAr: "إكسير الأرغان الذهبي لتغذية الأطراف وفروة الرأس",
    nameEn: "Golden Argan Elixir for Scalp & Split Ends",
    descAr: "تركيبة سريعة الامتصاص لا تترك أثراً دهنياً وتصلح التقصف.",
    descEn: "Fast-absorbing non-greasy elixir that seals split ends and nourishes roots.",
    price: 135,
    accent: "#CDA434",
  },
  {
    id: "hb-014",
    categories: ["styling-tools", "straight-hairstyles"],
    typeAr: "مكواة سيراميك احترافية",
    typeEn: "Pro Ceramic Styler",
    shadeAr: "أسود مطفي وذهبي",
    shadeEn: "Matte Black & Gold",
    nameAr: "مكواة فرد الشعر بألواح التيتانيوم والأيونات السالبة",
    nameEn: "Titanium Negative-Ion Hair Straightener",
    descAr: "تسخين فوري خلال 15 ثانية مع تحكم رقمي بدرجة الحرارة لحماية الشعر.",
    descEn: "15-second rapid heat-up with digital temperature control for zero damage.",
    price: 340,
    accent: "#1F2937",
  },
  {
    id: "hb-015",
    categories: ["hair-accessories"],
    typeAr: "طقم إكسسوارات حرير",
    typeEn: "Silk Accessory Set",
    shadeAr: "زمردي وشمبانيا",
    shadeEn: "Emerald & Champagne",
    nameAr: "طقم ربطات شعر حرير التوت الطبيعي ومشابك لؤلؤية",
    nameEn: "Mulberry Silk Scrunchies & Pearl Claw Clips Set",
    descAr: "تمنع تكسر الشعر وعلامات الشد أثناء النوم أو التصفيف اليومي.",
    descEn: "Prevents hair breakage, creases, and tension during sleep or styling.",
    price: 65,
    accent: "#10B981",
  },
];

export default function HairBeautyCatalog() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const [selectedCategory, setSelectedCategory] = useState<string>("all-hair");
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
  const [checkoutStep, setCheckoutStep] = useState<"bag" | "form" | "success">(
    "bag"
  );
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);

  // Checkout form fields
  const [customerName, setCustomerName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "card">("cod");
  const [formError, setFormError] = useState<string>("");
  const [lastOrder, setLastOrder] = useState<OrderSummary | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // ignore storage quota errors
    }
  }, [favorites]);

  const t = {
    brand: isArabic ? "أورفيليا — الشعر والجمال" : "ORVELIA — HAIR & BEAUTY",
    tagline: isArabic
      ? "تجربة ألوان وقصات الشعر افتراضياً، منتجات العناية، الزيوت، السيروم، وأدوات التصفيف"
      : "Virtual hair color & hairstyle try-on, hair care, oils, serums & styling tools",
    searchPlaceholder: isArabic
      ? "ابحثي بالاسم، القصة، اللون، أو نوع العناية..."
      : "Search by name, hairstyle, color, or care type...",
    sortLabel: isArabic ? "الترتيب:" : "Sort:",
    sortFeatured: isArabic ? "المميزة" : "Featured",
    sortPriceAsc: isArabic ? "السعر: الأقل إلى الأعلى" : "Price: Low to High",
    sortPriceDesc: isArabic ? "السعر: الأعلى إلى الأقل" : "Price: High to Low",
    sortName: isArabic ? "الاسم أبجدياً" : "Name A–Z",
    allCategories: isArabic ? "أقسام الشعر والجمال" : "Hair & Beauty Categories",
    resultsCount: (count: number, total: number) =>
      isArabic
        ? `عرض ${count} من أصل ${total} منتج`
        : `Showing ${count} of ${total} products`,
    shade: isArabic ? "الدرجة / التركيبة" : "Shade / Formula",
    addToBag: isArabic ? "أضيفي للشراء" : "Add to Buy",
    added: isArabic ? "في الحقيبة" : "In Bag",
    buyNow: isArabic ? "اشتري الآن" : "Buy Now",
    quickView: isArabic ? "معاينة سريعة" : "Quick View",
    favorite: isArabic ? "المفضلة" : "Favorite",
    bagTitle: isArabic ? "حقيبة الشراء" : "Purchase Bag",
    checkoutTitle: isArabic ? "بيانات التوصيل والطلب" : "Delivery & Checkout",
    emptyBag: isArabic
      ? "حقيبة الشراء فارغة حالياً. اختاري أي منتج يعجبكِ لإضافته."
      : "Your purchase bag is empty. Add any item you like to buy.",
    subtotal: isArabic ? "الإجمالي المستحق" : "Total Due",
    continueToCheckout: isArabic ? "متابعة لإتمام الشراء" : "Continue to Checkout",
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
    continueShopping: isArabic ? "متابعة التسوق" : "Continue Shopping",
    currency: isArabic ? "ر.س" : "SAR",
    pageOf: (page: number, pages: number) =>
      isArabic ? `صفحة ${page} من ${pages}` : `Page ${page} of ${pages}`,
    prev: isArabic ? "السابق" : "Prev",
    next: isArabic ? "التالي" : "Next",
    noResultsTitle: isArabic
      ? "لا توجد منتجات مطابقة لبحثكِ"
      : "No matching products found",
    noResultsDesc: isArabic
      ? "جرّبي تغيير كلمة البحث أو اختيار قسم آخر من القائمة."
      : "Try clearing your search query or choosing another category.",
    resetFilters: isArabic ? "إعادة ضبط الفلاتر" : "Reset Filters",
    categoriesCount: (n: number) => (isArabic ? `${n} قسم` : `${n} categories`),
    close: isArabic ? "إغلاق" : "Close",
    relatedCategories: isArabic ? "التصنيفات المرتبطة:" : "Categories:",
  };

  const categoryMap = useMemo(() => {
    const map: Record<string, CategoryItem> = {};
    for (const cat of HAIR_CATEGORIES) {
      map[cat.id] = cat;
    }
    return map;
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of HAIR_CATEGORIES) {
      counts[cat.id] = 0;
    }
    counts["all-hair"] = RAW_HAIR_CATALOG.length;

    for (const item of RAW_HAIR_CATALOG) {
      for (const cId of item.categories) {
        if (counts[cId] !== undefined && cId !== "all-hair") {
          counts[cId] += 1;
        }
      }
    }
    return counts;
  }, []);

  const groupedCategories = useMemo(() => {
    const groups: { groupLabel: string; items: CategoryItem[] }[] = [];
    const seen = new Map<string, { groupLabel: string; items: CategoryItem[] }>();
    for (const cat of HAIR_CATEGORIES) {
      const key = isArabic ? cat.groupAr : cat.groupEn;
      if (!seen.has(key)) {
        const groupObj = { groupLabel: key, items: [] as CategoryItem[] };
        seen.set(key, groupObj);
        groups.push(groupObj);
      }
      seen.get(key)!.items.push(cat);
    }
    return groups;
  }, [isArabic]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = RAW_HAIR_CATALOG.filter((item) => {
      const matchesCat =
        selectedCategory === "all-hair" ||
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
        return nA.localeCompare(nB, isArabic ? "ar" : "en");
      });
    }
    return sorted;
  }, [selectedCategory, searchQuery, sortBy, isArabic, categoryMap]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredProducts.slice(start, start + PAGE_SIZE);
  }, [filteredProducts, safePage]);

  const handleSelectCategory = (catId: string) => {
    setSelectedCategory(catId);
    setCurrentPage(1);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
    setCurrentPage(1);
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const addToCart = (product: ProductItem, openDrawer = false) => {
    setCheckoutStep("bag");
    setFormError("");
    setCart((prev) => {
      const existing = prev.find((entry) => entry.product.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, qty: entry.qty + 1 }
            : entry
        );
      }
      return [...prev, { product, qty: 1 }];
    });
    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.product.id === id ? { ...entry, qty: entry.qty + delta } : entry
        )
        .filter((entry) => entry.qty > 0)
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((entry) => entry.product.id !== id));
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.qty, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.product.price * entry.qty, 0),
    [cart]
  );

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError(t.requiredFieldsError);
      return;
    }

    const orderSummary: OrderSummary = {
      orderNumber: `ORV-${Math.floor(100000 + Math.random() * 900000)}`,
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

  const activeCategoryObj = categoryMap[selectedCategory] || HAIR_CATEGORIES[0];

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
                  {t.categoriesCount(HAIR_CATEGORIES.length - 1)}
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
              {selectedCategory !== "all-hair" && (
                <button
                  type="button"
                  onClick={() => handleSelectCategory("all-hair")}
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
                {isArabic ? activeCategoryObj.ar : activeCategoryObj.en}
              </h2>
            </div>
            <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
              {t.resultsCount(filteredProducts.length, RAW_HAIR_CATALOG.length)}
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
                  setSelectedCategory("all-hair");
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
                  const cartEntry = cart.find((e) => e.product.id === product.id);
                  const title = isArabic ? product.nameAr : product.nameEn;
                  const typeLabel = isArabic ? product.typeAr : product.typeEn;
                  const shadeLabel = isArabic ? product.shadeAr : product.shadeEn;
                  const descLabel = isArabic ? product.descAr : product.descEn;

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
                              style={{ backgroundColor: product.accent }}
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
                                onClick={() => updateQty(product.id, -1)}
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
                                onClick={() => updateQty(product.id, 1)}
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
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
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
                        setCurrentPage((p) => Math.min(totalPages, p + 1))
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl border border-emerald-500/25 bg-white p-6 shadow-2xl dark:bg-[#071810]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProduct(null)}
              aria-label={t.close}
              className={`absolute top-5 rounded-full p-2 text-slate-500 transition hover:bg-emerald-500/15 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-white ${
                isArabic ? "left-5" : "right-5"
              }`}
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-5 flex items-center gap-4">
              <span
                className="h-14 w-14 shrink-0 rounded-2xl border border-black/15 shadow-inner dark:border-white/20"
                style={{ backgroundColor: activeProduct.accent }}
              />
              <div className="pe-8">
                <span className="inline-block rounded-full bg-emerald-500/15 px-3 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                  {isArabic ? activeProduct.typeAr : activeProduct.typeEn}
                </span>
                <h3 className="mt-1.5 text-lg font-black text-[#071A2F] dark:text-white">
                  {isArabic ? activeProduct.nameAr : activeProduct.nameEn}
                </h3>
              </div>
            </div>

            <div className="mb-4 rounded-2xl border border-emerald-900/10 bg-[#F1F4F2] p-4 dark:border-emerald-500/15 dark:bg-[#040D09]">
              <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                {t.shade}:{" "}
                <span className="font-semibold text-[#071A2F] dark:text-white">
                  {isArabic ? activeProduct.shadeAr : activeProduct.shadeEn}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {isArabic ? activeProduct.descAr : activeProduct.descEn}
              </p>
            </div>

            <div className="mb-6 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                {t.relatedCategories}
              </span>
              {activeProduct.categories.map((catId) => {
                const c = categoryMap[catId];
                if (!c) return null;
                return (
                  <span
                    key={catId}
                    className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300"
                  >
                    {isArabic ? c.ar : c.en}
                  </span>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-emerald-900/10 pt-4 dark:border-emerald-500/15">
              <div className="text-xl font-black text-emerald-700 dark:text-emerald-400">
                {activeProduct.price}{" "}
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t.currency}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(activeProduct, true);
                    setActiveProduct(null);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 px-5 py-2.5 text-xs font-bold text-white shadow-md transition hover:opacity-95"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>{t.addToBag}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart & Checkout Slide-Over Drawer */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
          onClick={() => setIsCartOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col border-s border-emerald-500/20 bg-white shadow-2xl dark:bg-[#06110C]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-emerald-900/10 px-6 py-4 dark:border-emerald-500/15">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                <h2 className="text-base font-black text-[#071A2F] dark:text-white">
                  {checkoutStep === "form" ? t.checkoutTitle : t.bagTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label={t.close}
                className="rounded-full p-1.5 text-slate-500 transition hover:bg-emerald-500/15 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {checkoutStep === "success" && lastOrder ? (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <h3 className="text-lg font-black text-[#071A2F] dark:text-white">
                    {t.orderSuccessTitle}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                    {t.orderSuccessDesc}
                  </p>

                  <div className="mt-6 w-full space-y-2.5 rounded-2xl border border-emerald-500/25 bg-[#F1F4F2] p-4 text-start text-xs dark:bg-[#040D09]">
                    <div className="flex justify-between">
                      <span className="text-slate-500 dark:text-slate-400">
                        {t.orderNumberLabel}
                      </span>
                      <span className="font-black text-emerald-700 dark:text-emerald-400">
                        {lastOrder.orderNumber}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 dark:text-slate-400">
                        {t.namePlaceholder}:
                      </span>
                      <span className="font-bold text-[#071A2F] dark:text-white">
                        {lastOrder.customerName}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 dark:text-slate-400">
                        {t.phonePlaceholder}:
                      </span>
                      <span className="font-bold text-[#071A2F] dark:text-white">
                        {lastOrder.phone}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-emerald-900/10 pt-2 dark:border-emerald-500/15">
                      <span className="text-slate-500 dark:text-slate-400">
                        {t.subtotal}:
                      </span>
                      <span className="font-black text-emerald-700 dark:text-emerald-400">
                        {lastOrder.total} {t.currency}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setCheckoutStep("bag");
                      setIsCartOpen(false);
                    }}
                    className="mt-6 w-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 py-3 text-xs font-bold text-white shadow-md transition hover:opacity-95"
                  >
                    {t.continueShopping}
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="mb-3 h-10 w-10 text-slate-400" />
                  <p className="max-w-xs text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {t.emptyBag}
                  </p>
                </div>
              ) : checkoutStep === "bag" ? (
                <div className="space-y-4">
                  {cart.map(({ product, qty }) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-900/10 bg-[#F1F4F2] p-3.5 dark:border-emerald-500/15 dark:bg-[#071810]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="h-10 w-10 shrink-0 rounded-xl border border-black/15 dark:border-white/20"
                          style={{ backgroundColor: product.accent }}
                        />
                        <div className="min-w-0">
                          <h4 className="truncate text-xs font-bold text-[#071A2F] dark:text-white">
                            {isArabic ? product.nameAr : product.nameEn}
                          </h4>
                          <p className="mt-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                            {product.price * qty} {t.currency}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <div className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-white px-2 py-1 text-xs font-bold dark:bg-[#040D09]">
                          <button
                            type="button"
                            onClick={() => updateQty(product.id, -1)}
                            className="p-0.5 text-slate-600 hover:text-emerald-600 dark:text-slate-300"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-4 text-center">{qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(product.id, 1)}
                            className="p-0.5 text-slate-600 hover:text-emerald-600 dark:text-slate-300"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label="Remove item"
                          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-500/10 hover:text-rose-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <form
                  id="checkout-form"
                  onSubmit={handleConfirmOrder}
                  className="space-y-4"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setFormError("");
                      setCheckoutStep("bag");
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:underline dark:text-emerald-400"
                  >
                    {isArabic ? (
                      <ArrowRight className="h-3.5 w-3.5" />
                    ) : (
                      <ArrowLeft className="h-3.5 w-3.5" />
                    )}
                    <span>{t.backToBag}</span>
                  </button>

                  {formError && (
                    <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-semibold text-rose-600 dark:text-rose-300">
                      {formError}
                    </div>
                  )}

                  <div className="relative">
                    <User
                      className={`pointer-events-none absolute top-3.5 h-4 w-4 text-slate-400 ${
                        isArabic ? "right-3.5" : "left-3.5"
                      }`}
                    />
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={t.namePlaceholder}
                      className={`w-full rounded-xl border border-emerald-900/15 bg-[#F1F4F2] py-3 text-xs text-[#071A2F] outline-none focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#071810] dark:text-white ${
                        isArabic ? "pr-10 pl-3.5" : "pl-10 pr-3.5"
                      }`}
                    />
                  </div>

                  <div className="relative">
                    <Phone
                      className={`pointer-events-none absolute top-3.5 h-4 w-4 text-slate-400 ${
                        isArabic ? "right-3.5" : "left-3.5"
                      }`}
                    />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.phonePlaceholder}
                      className={`w-full rounded-xl border border-emerald-900/15 bg-[#F1F4F2] py-3 text-xs text-[#071A2F] outline-none focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#071810] dark:text-white ${
                        isArabic ? "pr-10 pl-3.5" : "pl-10 pr-3.5"
                      }`}
                    />
                  </div>

                  <div className="relative">
                    <MapPin
                      className={`pointer-events-none absolute top-3.5 h-4 w-4 text-slate-400 ${
                        isArabic ? "right-3.5" : "left-3.5"
                      }`}
                    />
                    <textarea
                      rows={3}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={t.addressPlaceholder}
                      className={`w-full rounded-xl border border-emerald-900/15 bg-[#F1F4F2] py-3 text-xs text-[#071A2F] outline-none focus:border-emerald-500 dark:border-emerald-500/20 dark:bg-[#071810] dark:text-white ${
                        isArabic ? "pr-10 pl-3.5" : "pl-10 pr-3.5"
                      }`}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("cod")}
                      className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-xs font-bold transition ${
                        paymentMethod === "cod"
                          ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                          : "border-emerald-900/15 bg-[#F1F4F2] text-slate-600 dark:border-emerald-500/20 dark:bg-[#071810] dark:text-slate-300"
                      }`}
                    >
                      <Banknote className="h-4 w-4" />
                      <span>{t.codLabel}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod("card")}
                      className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-xs font-bold transition ${
                        paymentMethod === "card"
                          ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                          : "border-emerald-900/15 bg-[#F1F4F2] text-slate-600 dark:border-emerald-500/20 dark:bg-[#071810] dark:text-slate-300"
                      }`}
                    >
                      <CreditCard className="h-4 w-4" />
                      <span>{t.cardLabel}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Drawer Footer */}
            {cart.length > 0 && checkoutStep !== "success" && (
              <div className="border-t border-emerald-900/10 bg-[#F1F4F2]/70 p-6 dark:border-emerald-500/15 dark:bg-[#040D09]">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    {t.subtotal}
                  </span>
                  <span className="text-lg font-black text-emerald-700 dark:text-emerald-400">
                    {cartSubtotal} {t.currency}
                  </span>
                </div>

                {checkoutStep === "bag" ? (
                  <button
                    type="button"
                    onClick={() => setCheckoutStep("form")}
                    className="w-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 py-3 text-xs font-bold text-white shadow-md transition hover:opacity-95"
                  >
                    {t.continueToCheckout}
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="checkout-form"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 py-3 text-xs font-bold text-white shadow-md transition hover:opacity-95"
                  >
                    <Check className="h-4 w-4" />
                    <span>{t.confirmOrder}</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}