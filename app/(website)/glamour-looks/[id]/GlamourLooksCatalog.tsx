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
const CART_STORAGE_KEY = "orvelia_glamour_looks_cart_v1";
const FAV_STORAGE_KEY = "orvelia_glamour_looks_fav_v1";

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

// تصنيفات قسم إطلالات الجمال والتألق (30 تصنيفاً)
export const GLAMOUR_CATEGORIES: CategoryItem[] = [
  { id: "all-glamour", ar: "جميع إطلالات الجمال", en: "All Glamour Looks", groupAr: "عام", groupEn: "General" },
  { id: "everyday-look", ar: "الإطلالة اليومية", en: "Everyday Glamour", groupAr: "حسب المناسبة", groupEn: "By Occasion" },
  { id: "natural-look", ar: "الإطلالة الطبيعية", en: "Natural Look", groupAr: "حسب المناسبة", groupEn: "By Occasion" },
  { id: "soft-look", ar: "الإطلالة الناعمة", en: "Soft Glamour", groupAr: "حسب المناسبة", groupEn: "By Occasion" },
  { id: "evening-look", ar: "إطلالات السهرات", en: "Evening Glamour", groupAr: "حسب المناسبة", groupEn: "By Occasion" },
  { id: "occasion-look", ar: "إطلالات المناسبات", en: "Occasion Glamour", groupAr: "حسب المناسبة", groupEn: "By Occasion" },
  { id: "bridal-look", ar: "إطلالات العرائس", en: "Bridal Glamour", groupAr: "حسب المناسبة", groupEn: "By Occasion" },
  { id: "pro-look", ar: "الإطلالة الاحترافية", en: "Professional Glamour", groupAr: "حسب المناسبة", groupEn: "By Occasion" },
  { id: "hollywood-look", ar: "إطلالة هوليود", en: "Hollywood Glamour", groupAr: "أساليب عالمية", groupEn: "Global Styles" },
  { id: "korean-look", ar: "الإطلالة الكورية", en: "Korean Beauty Look", groupAr: "أساليب عالمية", groupEn: "Global Styles" },
  { id: "french-look", ar: "الإطلالة الفرنسية", en: "French Chic Look", groupAr: "أساليب عالمية", groupEn: "Global Styles" },
  { id: "arabic-look", ar: "الإطلالة العربية", en: "Arabic Glamour", groupAr: "أساليب عالمية", groupEn: "Global Styles" },
  { id: "gulf-look", ar: "الإطلالة الخليجية", en: "Gulf Royal Look", groupAr: "أساليب عالمية", groupEn: "Global Styles" },
  { id: "glowy-finish", ar: "الإطلالة الطبيعية اللامعة", en: "Glowy Dewy Finish", groupAr: "اللمسة النهائية ونوع البشرة", groupEn: "Finish & Skin Type" },
  { id: "matte-finish", ar: "الإطلالة المات المخملية", en: "Velvet Matte Finish", groupAr: "اللمسة النهائية ونوع البشرة", groupEn: "Finish & Skin Type" },
  { id: "oily-skin", ar: "إطلالات البشرة الدهنية", en: "Oily Skin Formulas", groupAr: "اللمسة النهائية ونوع البشرة", groupEn: "Finish & Skin Type" },
  { id: "dry-skin", ar: "إطلالات البشرة الجافة", en: "Dry Skin Formulas", groupAr: "اللمسة النهائية ونوع البشرة", groupEn: "Finish & Skin Type" },
  { id: "combo-skin", ar: "إطلالات البشرة المختلطة", en: "Combination Skin Formulas", groupAr: "اللمسة النهائية ونوع البشرة", groupEn: "Finish & Skin Type" },
  { id: "lipstick-tryon", ar: "تجربة أحمر الشفاه", en: "Lipstick Try-On", groupAr: "التجربة الافتراضية", groupEn: "Virtual Try-On" },
  { id: "foundation-tryon", ar: "تجربة الفاونديشن", en: "Foundation Try-On", groupAr: "التجربة الافتراضية", groupEn: "Virtual Try-On" },
  { id: "concealer-tryon", ar: "تجربة الكونسيلر", en: "Concealer Try-On", groupAr: "التجربة الافتراضية", groupEn: "Virtual Try-On" },
  { id: "blush-tryon", ar: "تجربة البلاشر", en: "Blush Try-On", groupAr: "التجربة الافتراضية", groupEn: "Virtual Try-On" },
  { id: "highlighter-tryon", ar: "تجربة الهايلايتر", en: "Highlighter Try-On", groupAr: "التجربة الافتراضية", groupEn: "Virtual Try-On" },
  { id: "contour-tryon", ar: "تجربة الكونتور", en: "Contour Try-On", groupAr: "التجربة الافتراضية", groupEn: "Virtual Try-On" },
  { id: "bronzer-tryon", ar: "تجربة البرونزر", en: "Bronzer Try-On", groupAr: "التجربة الافتراضية", groupEn: "Virtual Try-On" },
  { id: "lipcolor-tryon", ar: "تجربة ألوان الشفاه", en: "Lip Color Try-On", groupAr: "التجربة الافتراضية", groupEn: "Virtual Try-On" },
  { id: "foundation-guide", ar: "دليل درجات الفاونديشن", en: "Foundation Shade Guide", groupAr: "الأدلة والتنسيق", groupEn: "Guides & Styling" },
  { id: "lipstick-guide", ar: "دليل ألوان أحمر الشفاه", en: "Lipstick Color Guide", groupAr: "الأدلة والتنسيق", groupEn: "Guides & Styling" },
  { id: "look-styling", ar: "تنسيق الإطلالات", en: "Glamour Styling", groupAr: "الأدلة والتنسيق", groupEn: "Guides & Styling" },
  { id: "ready-looks", ar: "إطلالات الجمال الجاهزة", en: "Ready-to-Wear Looks", groupAr: "الأدلة والتنسيق", groupEn: "Guides & Styling" },
];

// كتالوج منتجات ومجموعات إطلالات الجمال والتألق
export const RAW_GLAMOUR_CATALOG: ProductItem[] = [
  {
    id: "gl-001",
    categories: ["everyday-look", "natural-look", "soft-look", "korean-look", "glowy-finish"],
    typeAr: "مجموعة إطلالة صباحية",
    typeEn: "Morning Radiance Kit",
    shadeAr: "خوخي ندي شفاف",
    shadeEn: "Dewy Peach Sheer",
    nameAr: "مجموعة الإطلالة الكورية الندية اليومية",
    nameEn: "Korean Glass-Skin Everyday Glamour Set",
    descAr: "تجمع بين تنت الشفاه والخدود وهايلايتر لؤلؤي لإشراقة طبيعية ناعمة تدوم طوال اليوم.",
    descEn: "Combines a sheer lip & cheek tint with a pearl luminizer for an effortless everyday dewy glow.",
    price: 165,
    accent: "#F2A694",
  },
  {
    id: "gl-002",
    categories: ["bridal-look", "occasion-look", "pro-look", "arabic-look", "gulf-look"],
    typeAr: "بوكس إطلالة ملكية متكامل",
    typeEn: "Royal Bridal Palette Set",
    shadeAr: "ذهبي برونزي ومخملي",
    shadeEn: "Bronze Gold & Velvet Rose",
    nameAr: "حقيبة إطلالة العرائس والمناسبات الخليجية الفاخرة",
    nameEn: "Royal Gulf & Arabic Bridal Glamour Box",
    descAr: "ثبات احترافي حتى 16 ساعة مع ألوان دافئة غنية وإضاءة ذهبية فاخرة للمناسبات الكبرى.",
    descEn: "16-hour professional wear with rich warm pigments and golden radiance for grand celebrations.",
    price: 390,
    accent: "#C89654",
  },
  {
    id: "gl-003",
    categories: ["hollywood-look", "evening-look", "french-look", "matte-finish"],
    typeAr: "ثنائي كلاسيكي فاخر",
    typeEn: "Classic Red Carpet Duo",
    shadeAr: "أحمر قرمزي مطفي",
    shadeEn: "Crimson Velvet Matte",
    nameAr: "إطلالة هوليود واللمسة الفرنسية الكلاسيكية",
    nameEn: "Hollywood & French Chic Crimson Matte Duo",
    descAr: "أحمر شفاه مخملي ثابت مع محدد عيون فاحم لإطلالة سهرة أنيقة لا تُنسى.",
    descEn: "Transfer-proof velvet crimson lip color paired with intense noir liner for timeless evening allure.",
    price: 145,
    accent: "#A61C2E",
  },
  {
    id: "gl-004",
    categories: ["foundation-tryon", "foundation-guide", "oily-skin", "matte-finish"],
    typeAr: "كريم أساس بتقنية المطابقة",
    typeEn: "Smart-Match Matte Base",
    shadeAr: "بيج دافئ متوازن (W24)",
    shadeEn: "Warm Balanced Beige (W24)",
    nameAr: "فاونديشن التحكم باللمعان للبشرة الدهنية مع تجربة افتراضية",
    nameEn: "Oil-Control Velvet Foundation with Virtual Shade Try-On",
    descAr: "تغطية قابلة للبناء تخفي المسام وتوازن إفراز الدهون مع دليل درجات دقيق.",
    descEn: "Buildable pore-blurring coverage that balances shine with precision undertone matching.",
    price: 175,
    accent: "#D9A87E",
  },
  {
    id: "gl-005",
    categories: ["foundation-tryon", "foundation-guide", "dry-skin", "glowy-finish"],
    typeAr: "سيروم أساس مرطب",
    typeEn: "Hydrating Serum Base",
    shadeAr: "عاجي ذهبي مشرق (N18)",
    shadeEn: "Luminous Golden Ivory (N18)",
    nameAr: "سيروم فاونديشن بحمض الهيالورونيك للبشرة الجافة",
    nameEn: "Hyaluronic Glow Serum Base for Dry Skin",
    descAr: "يرطب البشرة بعمق ويمنح تغطية مرنة مشرقة دون تكتل أو جفاف.",
    descEn: "Deeply hydrates while delivering flexible, luminous coverage without clinging to dry patches.",
    price: 185,
    accent: "#E5BE9B",
  },
  {
    id: "gl-006",
    categories: ["combo-skin", "foundation-guide", "natural-look"],
    typeAr: "أساس متوازن للبشرة المختلطة",
    typeEn: "Adaptive Skin Tint",
    shadeAr: "عسلي محايد (M30)",
    shadeEn: "Neutral Honey (M30)",
    nameAr: "تينت البشرة المتوازن للبشرة المختلطة",
    nameEn: "Smart-Balance Skin Tint for Combination Skin",
    descAr: "يمتص اللمعان في منطقة الـ T-Zone ويرطب الخدين في آن واحد.",
    descEn: "Controls T-zone shine while hydrating dry cheeks for a seamless natural finish.",
    price: 155,
    accent: "#C99368",
  },
  {
    id: "gl-007",
    categories: ["concealer-tryon", "pro-look", "ready-looks"],
    typeAr: "خافي عيوب عالي التغطية",
    typeEn: "Full-Coverage Concealer",
    shadeAr: "فانيليا مشرقة (C12)",
    shadeEn: "Bright Vanilla (C12)",
    nameAr: "كونسيلر الإشراقة الفورية وتصحيح الهالات",
    nameEn: "Instant Brightening & Crease-Free Concealer",
    descAr: "تركيبة خفيفة لا تتجمع في الخطوط الدقيقة مع إمكانية تجربة الدرجة مباشرة.",
    descEn: "Weightless crease-resistant formula with instant virtual shade preview.",
    price: 110,
    accent: "#ECC9A8",
  },
  {
    id: "gl-008",
    categories: ["blush-tryon", "soft-look", "korean-look", "ready-looks"],
    typeAr: "بلاشر سائل حريري",
    typeEn: "Liquid Silk Blush",
    shadeAr: "وردي توتي ناعم",
    shadeEn: "Soft Berry Rose",
    nameAr: "بلاشر أورفيليا السائل بلمسة مخملية قابلة للدمج",
    nameEn: "Orvelia Soft-Focus Liquid Silk Blush",
    descAr: "نقطة واحدة تمنح وجنتيكِ تورداً طبيعياً يدوم 12 ساعة.",
    descEn: "One drop delivers a natural, blendable flush that stays vibrant for 12 hours.",
    price: 105,
    accent: "#E06D82",
  },
  {
    id: "gl-009",
    categories: ["highlighter-tryon", "glowy-finish", "evening-look", "bridal-look"],
    typeAr: "هايلايتر سائل وبودرة",
    typeEn: "Dual-Glow Luminizer",
    shadeAr: "شمبانيا لؤلؤي",
    shadeEn: "Champagne Pearl",
    nameAr: "هايلايتر إشراقة اللؤلؤ السائل للوجه وعظمة الخد",
    nameEn: "Pearl Beam Liquid & Powder Highlighter",
    descAr: "يعكس الضوء بنعومة فائقة دون حبيبات جليتر خشنة لإطلالة ساحرة.",
    descEn: "Reflects light seamlessly with micro-fine pearls and zero chunky glitter.",
    price: 125,
    accent: "#F3DFC1",
  },
  {
    id: "gl-010",
    categories: ["contour-tryon", "bronzer-tryon", "arabic-look", "look-styling"],
    typeAr: "باليت نحت وتدفئة الوجه",
    typeEn: "Sculpt & Warmth Duo",
    shadeAr: "كاكاو بارد وبرونز دافئ",
    shadeEn: "Cool Cocoa & Sunlit Bronze",
    nameAr: "باليت الكونتور والبرونزر الكريمي لتحديد الملامح",
    nameEn: "Cream Contour & Sunlit Bronzer Sculpting Palette",
    descAr: "تحديد احترافي لعظام الخد والأنف مع دفء برونزي طبيعي سهل الدمج.",
    descEn: "Effortlessly sculpts cheekbones and jawline while adding natural sun-kissed warmth.",
    price: 160,
    accent: "#8C583A",
  },
  {
    id: "gl-011",
    categories: ["lipstick-tryon", "lipcolor-tryon", "lipstick-guide", "french-look"],
    typeAr: "أحمر شفاه ساتان مرطب",
    typeEn: "Satin Hydrating Lipstick",
    shadeAr: "نود وردي خشبي",
    shadeEn: "Rosewood Nude",
    nameAr: "أحمر شفاه أورفيليا الساتاني الغني بزبدة الشيا",
    nameEn: "Orvelia Shea-Infused Satin Lip Color",
    descAr: "لون غني من تمريرة واحدة مع دليل اختيار الدرجة المناسبة للون بشرتكِ.",
    descEn: "One-swipe rich pigment paired with an undertone-matched color guide.",
    price: 98,
    accent: "#B85D66",
  },
  {
    id: "gl-012",
    categories: ["lipcolor-tryon", "lipstick-guide", "gulf-look", "occasion-look"],
    typeAr: "ملمع ومحدد شفاه مزدوج",
    typeEn: "Lip Liner & Gloss Set",
    shadeAr: "كراميل توفي لامع",
    shadeEn: "Glazed Toffee Caramel",
    nameAr: "طقم تحديد وتكبير الشفاه بلمعة الكريستال",
    nameEn: "Crystal Plump Lip Liner & Gloss Styling Duo",
    descAr: "يحدد الشفاه بدقة ويمنحها امتلاءً ولمعاناً زجاجياً جذاباً دون لزوجة.",
    descEn: "Defines lip contours and adds a non-sticky, mirror-gloss plumping finish.",
    price: 118,
    accent: "#9E5847",
  },
  {
    id: "gl-013",
    categories: ["look-styling", "ready-looks", "pro-look", "everyday-look"],
    typeAr: "خدمة وبطاقة تنسيق كاملة",
    typeEn: "Curated Full-Face Look",
    shadeAr: "تدرجات الموكا والورد",
    shadeEn: "Mocha & Dusty Rose",
    nameAr: "إطلالة أورفيليا المتكاملة الجاهزة (عيون + خدود + شفاه)",
    nameEn: "Orvelia Complete Coordinated Glamour Kit",
    descAr: "تنسيق لوني جاهز من خبراء التجميل يجمع 4 منتجات متناغمة في علبة واحدة.",
    descEn: "Expertly coordinated 4-piece full-face look harmonized for effortless application.",
    price: 275,
    accent: "#A66A6E",
  },
];

interface GlamourLooksCatalogProps {
  initialCategory: string;
}

export default function GlamourLooksCatalog({
  initialCategory,
}: GlamourLooksCatalogProps) {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  // يبدأ القسم المختار حسب التصنيف القادم من رابط الصفحة
  const [selectedCategory, setSelectedCategory] =
    useState<string>(initialCategory);

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [currentPage, setCurrentPage] = useState<number>(1);

  // مزامنة التصنيف عند الانتقال بين صفحات التصنيفات
  useEffect(() => {
    const categoryExists = GLAMOUR_CATEGORIES.some(
      (category) => category.id === initialCategory
    );

    setSelectedCategory(
      categoryExists ? initialCategory : "all-glamour"
    );

    setSearchQuery("");
    setSortBy("featured");
    setCurrentPage(1);
  }, [initialCategory]);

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
    brand: isArabic ? "أورفيليا — إطلالات الجمال والتألق" : "ORVELIA — GLAMOUR & LOOKS",
    tagline: isArabic
      ? "إطلالات يومية وعرائس، أساليب عالمية، تجربة افتراضية مباشرة، وأدلة اختيار الدرجات"
      : "Everyday & bridal looks, global styles, live virtual try-on & shade guides",
    searchPlaceholder: isArabic
      ? "ابحثي بالإطلالة، الأسلوب، نوع البشرة، أو الدرجة..."
      : "Search by look, style, skin type, or shade...",
    sortLabel: isArabic ? "الترتيب:" : "Sort:",
    sortFeatured: isArabic ? "المميزة" : "Featured",
    sortPriceAsc: isArabic ? "السعر: الأقل إلى الأعلى" : "Price: Low to High",
    sortPriceDesc: isArabic ? "السعر: الأعلى إلى الأقل" : "Price: High to Low",
    sortName: isArabic ? "الاسم أبجدياً" : "Name A–Z",
    allCategories: isArabic ? "أقسام الإطلالات" : "Glamour Categories",
    resultsCount: (count: number, total: number) =>
      isArabic
        ? `عرض ${count} من أصل ${total} إطلالة ومنتج`
        : `Showing ${count} of ${total} looks & products`,
    shade: isArabic ? "الدرجة / اللمسة" : "Shade / Finish",
    addToBag: isArabic ? "أضيفي للشراء" : "Add to Buy",
    added: isArabic ? "في الحقيبة" : "In Bag",
    buyNow: isArabic ? "اشتري الآن" : "Buy Now",
    quickView: isArabic ? "معاينة سريعة" : "Quick View",
    favorite: isArabic ? "المفضلة" : "Favorite",
    bagTitle: isArabic ? "حقيبة الشراء" : "Purchase Bag",
    checkoutTitle: isArabic ? "بيانات التوصيل والطلب" : "Delivery & Checkout",
    emptyBag: isArabic
      ? "حقيبة الشراء فارغة حالياً. اختاري أي إطلالة أو منتج يعجبكِ لإضافته."
      : "Your purchase bag is empty. Add any look or item you like to buy.",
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
      ? "لا توجد نتائج مطابقة لبحثكِ"
      : "No matching looks found",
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
    for (const cat of GLAMOUR_CATEGORIES) {
      map[cat.id] = cat;
    }
    return map;
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of GLAMOUR_CATEGORIES) {
      counts[cat.id] = 0;
    }
    counts["all-glamour"] = RAW_GLAMOUR_CATALOG.length;

    for (const item of RAW_GLAMOUR_CATALOG) {
      for (const cId of item.categories) {
        if (counts[cId] !== undefined && cId !== "all-glamour") {
          counts[cId] += 1;
        }
      }
    }
    return counts;
  }, []);

  const groupedCategories = useMemo(() => {
    const groups: { groupLabel: string; items: CategoryItem[] }[] = [];
    const seen = new Map<string, { groupLabel: string; items: CategoryItem[] }>();
    for (const cat of GLAMOUR_CATEGORIES) {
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

    const list = RAW_GLAMOUR_CATALOG.filter((item) => {
      const matchesCat =
        selectedCategory === "all-glamour" ||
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

  const activeCategoryObj = categoryMap[selectedCategory] || GLAMOUR_CATEGORIES[0];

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
                  {t.categoriesCount(GLAMOUR_CATEGORIES.length - 1)}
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
              {selectedCategory !== "all-glamour" && (
                <button
                  type="button"
                  onClick={() => handleSelectCategory("all-glamour")}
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
              {t.resultsCount(filteredProducts.length, RAW_GLAMOUR_CATALOG.length)}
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
                  setSelectedCategory("all-glamour");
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
                      <div className="flex min-w-0 items-center gap-3">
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