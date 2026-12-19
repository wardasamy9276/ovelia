export interface SkincareCategory {
  id: string;
  groupAr: string;
  groupEn: string;
  ar: string;
  en: string;
}

export interface SkincareItem {
  id: string;
  categories: string[];
  typeAr: string;
  typeEn: string;
  ingredientAr: string;
  ingredientEn: string;
  skinTypeAr: string;
  skinTypeEn: string;
  nameAr: string;
  nameEn: string;
  descAr: string;
  descEn: string;
  tipAr: string;
  tipEn: string;
  price: number;
  accent: string;
}

const CORE = { groupAr: "خطوات العناية الأساسية", groupEn: "Core Care Steps" };
const DAY = { groupAr: "النهار، الليل، العين والشفاه", groupEn: "Day, Night, Eye & Lip" };
const SKIN = { groupAr: "حسب نوع البشرة", groupEn: "By Skin Type" };
const ROUT = { groupAr: "الروتين، التحليل والأدلة", groupEn: "Routines, Tests & Guides" };

export const SKINCARE_CATEGORIES: SkincareCategory[] = [
  { id: "all-skincare", groupAr: "نظرة عامة", groupEn: "Overview", ar: "جميع منتجات البشرة", en: "All Skincare Products" },
  { id: "cleanser", ...CORE, ar: "غسول الوجه", en: "Face Cleanser" },
  { id: "toner", ...CORE, ar: "تونر الوجه", en: "Face Toner" },
  { id: "serum", ...CORE, ar: "السيروم", en: "Face Serum" },
  { id: "moisturizer", ...CORE, ar: "مرطب الوجه", en: "Face Moisturizer" },
  { id: "sunscreen", ...CORE, ar: "واقي الشمس", en: "Sunscreen" },
  { id: "masks", ...CORE, ar: "ماسك الوجه", en: "Face Masks" },
  { id: "exfoliator", ...CORE, ar: "مقشر الوجه", en: "Face Exfoliator" },
  { id: "night-cream", ...DAY, ar: "كريم الليل", en: "Night Cream" },
  { id: "day-cream", ...DAY, ar: "كريم النهار", en: "Day Cream" },
  { id: "lip-care", ...DAY, ar: "العناية بالشفاه", en: "Lip Care" },
  { id: "eye-care", ...DAY, ar: "العناية بمنطقة العين وكريم العين", en: "Eye Care & Eye Cream" },
  { id: "dark-circles", ...DAY, ar: "علاج الهالات السوداء", en: "Dark Circle Care" },
  { id: "oily-care", ...SKIN, ar: "العناية بالبشرة الدهنية", en: "Oily Skin Care" },
  { id: "dry-care", ...SKIN, ar: "العناية بالبشرة الجافة", en: "Dry Skin Care" },
  { id: "sensitive-care", ...SKIN, ar: "العناية بالبشرة الحساسة", en: "Sensitive Skin Care" },
  { id: "combo-care", ...SKIN, ar: "العناية بالبشرة المختلطة", en: "Combination Skin Care" },
  { id: "morning-routine", ...ROUT, ar: "روتين الصباح وتحليل البشرة", en: "Morning Routine & Skin Analysis" },
  { id: "night-routine", ...ROUT, ar: "روتين المساء", en: "Night Routine" },
  { id: "weekly-routine", ...ROUT, ar: "روتين العناية الأسبوعي", en: "Weekly Skincare Routine" },
  { id: "skin-guides", ...ROUT, ar: "اختبارات ودليل منتجات البشرة", en: "Skin Tests & Skincare Guide" },
];

type Ingredient = [string, string, string, string];

interface Family {
  typeAr: string;
  typeEn: string;
  baseAr: string;
  baseEn: string;
  cats: string[];
  tipAr: string;
  tipEn: string;
  basePrice: number;
  ingredients: Ingredient[];
}

const FAMILIES: Family[] = [
  {
    typeAr: "غسول منقٍ", typeEn: "Purifying Cleanser", baseAr: "غسول الوجه", baseEn: "Face Cleanser",
    cats: ["cleanser", "morning-routine", "night-routine"],
    tipAr: "دلّكي الرغوة بلطف لمدة 60 ثانية على البشرة المبللة ثم اشطفيها بماء فاتر.",
    tipEn: "Massage gently onto damp skin for 60 seconds and rinse with lukewarm water.",
    basePrice: 95,
    ingredients: [
      ["حمض الساليسيليك", "Salicylic Acid", "ينظف المسام بعمق ويقلل الزيوت الزائدة دون جفاف.", "Cleanses pores deeply and controls excess oil without dryness."],
      ["نياسيناميد", "Niacinamide", "ينقي البشرة ويوازن إفراز الدهون ويحسّن ملمسها.", "Purifies skin, balances sebum and refines texture."],
      ["الأرز والحليب", "Rice & Milk", "يغسل البشرة بلطف ويمنحها نعومة وإشراقاً هادئاً.", "Washes gently and leaves skin soft with a calm glow."],
      ["الشاي الأخضر", "Green Tea", "مضادات أكسدة طبيعية تنعش البشرة وتزيل الشوائب اليومية.", "Natural antioxidants refresh skin and lift daily impurities."],
      ["حمض الهيالورونيك", "Hyaluronic Acid", "ينظف دون أن يسحب ترطيب البشرة ويترك إحساساً مريحاً.", "Cleanses without stripping moisture, leaving skin comfortable."],
      ["السنتيلا أسياتيكا", "Centella Asiatica", "غسول لطيف يهدئ الاحمرار ويحمي البشرة الحساسة.", "A gentle wash that calms redness and protects sensitive skin."],
      ["الألوفيرا", "Aloe Vera", "ينظف بلطف وينعش البشرة ويحافظ على ليونتها.", "Cleanses gently, refreshes and keeps skin supple."],
      ["الفحم النشط", "Activated Charcoal", "يمتص الشوائب والزيوت من المسام ويمنح بشرة صافية.", "Draws impurities and oil from pores for clearer skin."],
      ["زيت الجوجوبا", "Jojoba Oil", "يذيب المكياج وبقايا اليوم بلطف ويحافظ على توازن البشرة.", "Melts makeup and daily residue while keeping skin balanced."],
      ["حمض اللاكتيك", "Lactic Acid", "يزيل الخلايا الميتة السطحية بلطف ويحسّن صفاء البشرة.", "Gently lifts dead surface cells for clearer skin."],
    ],
  },
  {
    typeAr: "تونر متوازن", typeEn: "Balancing Toner", baseAr: "تونر الوجه", baseEn: "Face Toner",
    cats: ["toner", "morning-routine", "night-routine"],
    tipAr: "طبّقيه بالتربيت الخفيف بأطراف الأصابع بعد الغسول مباشرة.",
    tipEn: "Pat gently with fingertips right after cleansing.",
    basePrice: 105,
    ingredients: [
      ["بانثينول B5", "Panthenol B5", "يعيد توازن رطوبة البشرة ويهدئها بعد الغسول.", "Restores hydration balance and soothes after cleansing."],
      ["ماء الورد", "Rose Water", "ينعش البشرة ويمنحها نضارة ورائحة خفيفة.", "Refreshes skin with light fragrance and visible freshness."],
      ["حمض الجليكوليك", "Glycolic Acid", "يصقل سطح البشرة ويوحّد الملمس بتقشير لطيف.", "Smooths the surface and evens texture with gentle exfoliation."],
      ["خلاصة الأرز", "Rice Extract", "يرطب ويمنح البشرة إشراقة ناعمة.", "Hydrates and gives skin a soft glow."],
      ["نياسيناميد", "Niacinamide", "يضيّق مظهر المسام ويوازن الدهون.", "Minimizes the look of pores and balances oil."],
      ["الهاماميليس", "Witch Hazel", "يشدّ البشرة ويقلل لمعان الدهون طوال اليوم.", "Tones skin and reduces shine through the day."],
      ["حمض الهيالورونيك", "Hyaluronic Acid", "ترطيب فوري يهيئ البشرة لامتصاص السيروم.", "Instant hydration that preps skin for serum."],
      ["الشاي الأخضر", "Green Tea", "يهدئ البشرة ويحميها بمضادات الأكسدة.", "Calms skin and protects with antioxidants."],
      ["السنتيلا أسياتيكا", "Centella Asiatica", "يخفف الاحمرار والتحسس ويقوي حاجز البشرة.", "Eases redness and sensitivity and supports the barrier."],
      ["الألوفيرا", "Aloe Vera", "ترطيب مائي منعش وخفيف على البشرة.", "A light, refreshing watery hydration."],
    ],
  },
  {
    typeAr: "سيروم مركّز", typeEn: "Targeted Serum", baseAr: "سيروم الوجه", baseEn: "Face Serum",
    cats: ["serum", "morning-routine", "skin-guides"],
    tipAr: "ضعي 3 إلى 4 قطرات على بشرة نظيفة قبل المرطب مباشرة.",
    tipEn: "Apply 3–4 drops on clean skin right before moisturizer.",
    basePrice: 150,
    ingredients: [
      ["فيتامين C", "Vitamin C", "يوحّد لون البشرة ويقلل مظهر التصبغات ويمنح إشراقة.", "Evens tone, softens the look of dark spots and boosts radiance."],
      ["حمض الهيالورونيك", "Hyaluronic Acid", "يرطب البشرة بعمق ويمنحها امتلاءً ونعومة.", "Hydrates deeply for plump, smooth skin."],
      ["نياسيناميد 10%", "Niacinamide 10%", "ينظم الدهون ويقلل مظهر المسام والعيوب.", "Regulates oil and minimizes the look of pores and blemishes."],
      ["الريتينول", "Retinol", "يدعم تجدد البشرة ويقلل مظهر الخطوط الدقيقة.", "Supports renewal and softens the look of fine lines."],
      ["حمض الأزيليك", "Azelaic Acid", "يخفف الاحمرار وآثار الحبوب ويحسّن صفاء البشرة.", "Reduces redness and post-blemish marks for clearer skin."],
      ["الببتيدات", "Peptides", "يدعم مرونة البشرة وتماسكها مع الاستخدام المنتظم.", "Supports firmness and elasticity with regular use."],
      ["ألفا أربوتين", "Alpha Arbutin", "يفتح مظهر البقع الداكنة بلطف ويوحّد اللون.", "Gently brightens dark spots and evens skin tone."],
      ["السيراميدات", "Ceramides", "يقوي حاجز البشرة ويحبس الرطوبة.", "Strengthens the barrier and locks in moisture."],
      ["السنتيلا أسياتيكا", "Centella Asiatica", "يهدئ البشرة المتهيجة ويعيد راحتها.", "Soothes irritated skin and restores comfort."],
      ["حمض الساليسيليك", "Salicylic Acid", "ينظف المسام ويقلل الحبوب والرؤوس السوداء.", "Clears pores and reduces breakouts and blackheads."],
    ],
  },
  {
    typeAr: "مرطب وكريم نهار", typeEn: "Moisturizer & Day Cream", baseAr: "كريم الوجه المرطب", baseEn: "Face Moisturizer",
    cats: ["moisturizer", "day-cream", "morning-routine"],
    tipAr: "ضعيه على بشرة ما تزال رطبة قليلاً لتعزيز حبس الماء.",
    tipEn: "Apply onto slightly damp skin to maximize moisture retention.",
    basePrice: 120,
    ingredients: [
      ["السيراميدات", "Ceramides", "يقوي حاجز البشرة ويحبس الترطيب بقوام ناعم.", "Strengthens the barrier and seals in moisture with a smooth texture."],
      ["حمض الهيالورونيك", "Hyaluronic Acid", "ترطيب خفيف ممتد طوال اليوم.", "Light, lasting hydration all day."],
      ["زبدة الشيا", "Shea Butter", "تغذية غنية تمنح الراحة للبشرة الجافة.", "Rich nourishment that comforts dry skin."],
      ["السكوالين", "Squalane", "يرطب دون ثقل ويمنح البشرة مرونة.", "Hydrates without heaviness and boosts suppleness."],
      ["نياسيناميد", "Niacinamide", "يوازن الدهون ويحسّن ملمس البشرة.", "Balances oil and improves skin texture."],
      ["الألوفيرا", "Aloe Vera", "جل كريمي منعش سريع الامتصاص.", "A fresh, fast-absorbing gel-cream."],
      ["البروبوليس", "Propolis", "يهدئ ويرطب ويمنح البشرة لمعة صحية.", "Soothes, hydrates and adds a healthy glow."],
      ["الكولاجين البحري", "Marine Collagen", "يدعم مظهر البشرة الممتلئة والمشدودة.", "Supports a plump, firm look."],
      ["فيتامين E", "Vitamin E", "مضاد أكسدة يحمي ويغذي البشرة يومياً.", "An antioxidant that protects and nourishes daily."],
      ["البانثينول", "Panthenol", "يهدئ ويرمم البشرة الحساسة ويرطبها.", "Soothes, repairs and hydrates sensitive skin."],
    ],
  },
  {
    typeAr: "واقي شمس", typeEn: "Sunscreen", baseAr: "واقي الشمس", baseEn: "Sunscreen",
    cats: ["sunscreen", "morning-routine"],
    tipAr: "ضعي إصبعين كاملين للوجه والرقبة وأعيدي التوزيع كل ساعتين.",
    tipEn: "Use the two-finger rule for face and neck and reapply every 2 hours.",
    basePrice: 130,
    ingredients: [
      ["SPF 50+ سائل شفاف", "SPF 50+ Invisible Fluid", "حماية عالية بقوام خفيف دون أثر أبيض.", "High protection with a weightless finish and no white cast."],
      ["SPF 30 يومي", "SPF 30 Daily", "حماية يومية مريحة تناسب الاستخدام المتكرر.", "Comfortable daily protection for everyday use."],
      ["واقي معدني زنك", "Mineral Zinc", "فلاتر معدنية لطيفة مناسبة للبشرة الحساسة.", "Gentle mineral filters suited to sensitive skin."],
      ["واقي بلون خفيف", "Light Tint", "يوحّد اللون ويحمي من الأشعة في خطوة واحدة.", "Evens tone and protects in a single step."],
      ["واقي مرطب هيالورونيك", "Hydrating Hyaluronic", "يرطب ويحمي في آن واحد.", "Hydrates and protects at once."],
      ["واقي مطفي للدهنية", "Matte Finish", "ملمس مطفي يتحكم باللمعان طوال اليوم.", "A matte finish that controls shine all day."],
      ["واقي نياسيناميد", "Niacinamide Shield", "حماية مع توازن للدهون ومسام أنقى.", "Protection with oil balance and clearer-looking pores."],
      ["واقي مقاوم للماء", "Water-Resistant", "ثبات عالٍ عند التعرق والسباحة.", "Long-wear hold for sweat and swimming."],
      ["واقي ألوفيرا", "Aloe Cooling", "ملمس منعش يهدئ البشرة تحت الشمس.", "A cooling feel that comforts skin in the sun."],
      ["واقي فيتامين E", "Vitamin E Defense", "يضيف مضادات الأكسدة إلى حماية الشمس.", "Adds antioxidant support to sun protection."],
    ],
  },
  {
    typeAr: "ماسك أسبوعي", typeEn: "Weekly Mask", baseAr: "ماسك الوجه", baseEn: "Face Mask",
    cats: ["masks", "weekly-routine"],
    tipAr: "اتركيه 10 دقائق فقط ثم اغسليه بلطف ولا تدعيه يجف تماماً.",
    tipEn: "Leave on for 10 minutes only, rinse gently and don't let it fully dry.",
    basePrice: 110,
    ingredients: [
      ["طين الكاولين", "Kaolin Clay", "يمتص الزيوت الزائدة وينقي المسام.", "Absorbs excess oil and clears pores."],
      ["الفحم النشط", "Activated Charcoal", "يسحب الشوائب بعمق من سطح البشرة.", "Pulls impurities from the skin surface."],
      ["الألوفيرا", "Aloe Vera", "ترطيب منعش يهدئ البشرة.", "Refreshing hydration that calms skin."],
      ["العسل والشوفان", "Honey & Oat", "تغذية ناعمة تهدئ وترطب البشرة الجافة.", "Soft nourishment that soothes and hydrates dry skin."],
      ["فيتامين C", "Vitamin C", "يمنح إشراقة فورية ويوحّد اللون.", "Delivers instant glow and evens tone."],
      ["حمض الهيالورونيك", "Hyaluronic Acid", "ماسك ترطيب مكثف لبشرة ممتلئة.", "An intensive hydration mask for plump skin."],
      ["الطين الوردي", "Pink Clay", "تنقية لطيفة مناسبة للبشرة الحساسة.", "Gentle purifying for sensitive skin."],
      ["الشاي الأخضر", "Green Tea", "يهدئ ويحمي بمضادات الأكسدة.", "Calms and protects with antioxidants."],
      ["الكولاجين", "Collagen", "يدعم مرونة البشرة ونضارتها.", "Supports elasticity and freshness."],
      ["السنتيلا أسياتيكا", "Centella Asiatica", "يخفف الاحمرار ويريح البشرة المتعبة.", "Reduces redness and comforts tired skin."],
    ],
  },
  {
    typeAr: "مقشر أسبوعي", typeEn: "Weekly Exfoliator", baseAr: "مقشر الوجه", baseEn: "Face Exfoliator",
    cats: ["exfoliator", "weekly-routine"],
    tipAr: "استخدميه مرة إلى مرتين أسبوعياً مساءً وتجنبي دمجه مع منتجات فعّالة أخرى.",
    tipEn: "Use 1–2 times weekly at night and avoid stacking with other strong actives.",
    basePrice: 125,
    ingredients: [
      ["AHA + BHA", "AHA + BHA", "تقشير كيميائي متوازن يحسّن الصفاء والملمس.", "Balanced chemical exfoliation for clarity and texture."],
      ["حمض الساليسيليك", "Salicylic Acid", "ينظف المسام من الداخل ويقلل الرؤوس السوداء.", "Clears pores from within and reduces blackheads."],
      ["حمض الماندليك", "Mandelic Acid", "تقشير لطيف يناسب البشرة الحساسة.", "A gentle exfoliant suited to sensitive skin."],
      ["إنزيمات البابايا", "Papaya Enzymes", "تقشير إنزيمي ناعم دون حبيبات.", "Soft enzyme exfoliation without grains."],
      ["حمض اللاكتيك", "Lactic Acid", "يزيل الخلايا الميتة ويحافظ على الترطيب.", "Removes dead cells while keeping hydration."],
      ["حمض الجليكوليك", "Glycolic Acid", "يصقل البشرة ويمنحها إشراقة واضحة.", "Smooths and brings out visible radiance."],
      ["حبيبات الأرز الناعمة", "Fine Rice Grains", "تقشير فيزيائي ناعم يناسب الاستخدام الأسبوعي.", "A fine physical exfoliant for weekly use."],
      ["حمض الغلوكونولاكتون", "Gluconolactone PHA", "تقشير شديد اللطف مع ترطيب.", "Very gentle exfoliation with hydration."],
      ["السكر البني", "Brown Sugar", "يزيل الجفاف السطحي ويمنح نعومة فورية.", "Buffs away surface dryness for instant softness."],
      ["القهوة والألوفيرا", "Coffee & Aloe", "ينشّط البشرة ويصقلها دون جفاف.", "Energizes and polishes without dryness."],
    ],
  },
  {
    typeAr: "كريم ليلي", typeEn: "Night Cream", baseAr: "كريم الليل", baseEn: "Night Cream",
    cats: ["night-cream", "night-routine"],
    tipAr: "ابدئي 3 ليالٍ أسبوعياً ثم زيدي تدريجياً حسب تحمل بشرتكِ.",
    tipEn: "Start 3 nights a week and build up gradually as tolerated.",
    basePrice: 160,
    ingredients: [
      ["الريتينول اللطيف", "Gentle Retinol", "يدعم تجدد البشرة ليلاً ويحسّن الملمس.", "Supports overnight renewal and improves texture."],
      ["الببتيدات", "Peptides", "يدعم تماسك البشرة ومرونتها أثناء النوم.", "Supports firmness and elasticity while you sleep."],
      ["السكوالين النباتي", "Plant Squalane", "تغذية ليلية خفيفة تترك البشرة ناعمة.", "A light night nourishment that leaves skin soft."],
      ["السيراميدات", "Ceramides", "يرمم حاجز البشرة طوال الليل.", "Repairs the barrier overnight."],
      ["زبدة الشيا", "Shea Butter", "ترطيب غني للبشرة الجافة المتعبة.", "Rich hydration for dry, tired skin."],
      ["نياسيناميد", "Niacinamide", "يوحّد اللون ويحسّن ملمس البشرة صباحاً.", "Evens tone and refines texture by morning."],
      ["الكولاجين", "Collagen", "يعزز مظهر البشرة الممتلئة عند الاستيقاظ.", "Boosts a plump look upon waking."],
      ["حمض الهيالورونيك", "Hyaluronic Acid", "ترطيب عميق ممتد طوال الليل.", "Deep hydration all night long."],
      ["بيتا غلوكان", "Beta-Glucan", "يهدئ ويرمم البشرة الحساسة.", "Soothes and restores sensitive skin."],
      ["زيت الأرغان", "Argan Oil", "يغذي البشرة ويمنحها ليونة وإشراقاً.", "Nourishes skin for suppleness and glow."],
    ],
  },
  {
    typeAr: "بلسم شفاه", typeEn: "Lip Care Balm", baseAr: "بلسم الشفاه", baseEn: "Lip Balm",
    cats: ["lip-care", "morning-routine", "night-routine"],
    tipAr: "ضعيه كطبقة سميكة قبل النوم وبعد مسح الروج.",
    tipEn: "Apply a generous layer before bed and after removing lipstick.",
    basePrice: 55,
    ingredients: [
      ["زبدة الشيا", "Shea Butter", "يرطب الشفاه الجافة ويمنحها نعومة.", "Conditions dry lips for a soft finish."],
      ["شمع العسل", "Beeswax", "يحبس الترطيب ويحمي الشفاه من الجفاف.", "Seals in moisture and protects against dryness."],
      ["زبدة الكاكاو", "Cocoa Butter", "تغذية غنية للشفاه المتشققة.", "Rich nourishment for chapped lips."],
      ["زيت جوز الهند", "Coconut Oil", "ترطيب لطيف بملمس ناعم.", "Gentle hydration with a smooth feel."],
      ["فيتامين E", "Vitamin E", "يغذي ويحمي الشفاه يومياً.", "Nourishes and protects lips daily."],
      ["العسل", "Honey", "يرطب ويمنح الشفاه لمعة صحية.", "Hydrates and gives lips a healthy shine."],
      ["الببتيدات", "Peptides", "يدعم مظهر الشفاه الممتلئة.", "Supports a fuller look."],
      ["SPF 15", "SPF 15", "ترطيب مع حماية خفيفة من الشمس.", "Hydration with light sun protection."],
      ["زيت الجوجوبا", "Jojoba Oil", "يمنح الشفاه مرونة ونعومة.", "Gives lips suppleness and softness."],
      ["الألوفيرا", "Aloe Vera", "ينعش ويهدئ الشفاه المتهيجة.", "Refreshes and calms irritated lips."],
    ],
  },
  {
    typeAr: "كريم العين", typeEn: "Eye Cream", baseAr: "كريم منطقة العين", baseEn: "Eye Cream",
    cats: ["eye-care", "dark-circles", "night-routine"],
    tipAr: "ربّتي بنقطة بحجم حبة الأرز بإصبع البنصر من الزاوية الداخلية للخارج.",
    tipEn: "Tap a rice-grain amount with your ring finger from inner to outer corner.",
    basePrice: 140,
    ingredients: [
      ["الكافيين", "Caffeine", "يخفف مظهر الهالات والانتفاخ الصباحي.", "Softens the look of dark circles and morning puffiness."],
      ["الببتيدات", "Peptides", "يدعم مرونة الجلد حول العين.", "Supports skin elasticity around the eyes."],
      ["فيتامين K", "Vitamin K", "يحسّن مظهر الهالات الداكنة.", "Improves the look of dark circles."],
      ["الريتينول اللطيف", "Gentle Retinol", "يقلل مظهر الخطوط الرفيعة حول العين.", "Softens the look of fine lines around eyes."],
      ["حمض الهيالورونيك", "Hyaluronic Acid", "ترطيب مكثف لمنطقة العين.", "Intensive hydration for the eye area."],
      ["فيتامين C", "Vitamin C", "يمنح منطقة العين إشراقة ويوحّد اللون.", "Brightens and evens the eye area."],
      ["نياسيناميد", "Niacinamide", "يقوي الجلد الرقيق ويحسّن لونه.", "Strengthens thin skin and improves tone."],
      ["الخيار والألوفيرا", "Cucumber & Aloe", "ينعش ويهدئ العين المتعبة.", "Refreshes and calms tired eyes."],
      ["السيراميدات", "Ceramides", "يحمي الجلد الحساس حول العين.", "Protects delicate skin around the eyes."],
      ["الكولاجين", "Collagen", "يدعم مظهر مشدود حول العين.", "Supports a firmer look around the eyes."],
    ],
  },
];

const SKIN_TYPES: [string, string, string | null, string, string][] = [
  ["دهنية", "Oily", "oily-care", "ملمس خفيف يناسب البشرة الدهنية.", "A light feel that suits oily skin."],
  ["جافة", "Dry", "dry-care", "قوام مغذٍ يناسب البشرة الجافة.", "A nourishing feel that suits dry skin."],
  ["حساسة", "Sensitive", "sensitive-care", "تركيبة لطيفة تناسب البشرة الحساسة.", "A gentle formula that suits sensitive skin."],
  ["مختلطة", "Combination", "combo-care", "توازن مثالي للبشرة المختلطة.", "A balanced feel for combination skin."],
  ["جميع أنواع البشرة", "All Skin Types", null, "مناسب لمعظم أنواع البشرة.", "Suitable for most skin types."],
];

const VARIANTS: [string, string, number][] = [
  ["يومي", "Daily", 1.0],
  ["خفيف", "Light", 0.95],
  ["مركّز", "Concentrated", 1.2],
  ["مكثّف", "Intensive", 1.35],
  ["حجم السفر", "Travel Size", 0.6],
  ["عبوة اقتصادية", "Value Size", 1.8],
];

const ACCENTS = [
  "#4EA8DE", "#74C69D", "#F4A261", "#90BE6D", "#52B788", "#C08497",
  "#6D597A", "#40916C", "#E76F51", "#D97288", "#2A9D8F", "#E9C46A",
];

function buildItems(): SkincareItem[] {
  const items: SkincareItem[] = [];
  let n = 0;

  FAMILIES.forEach((fam, fi) => {
    fam.ingredients.forEach(([iAr, iEn, bnAr, bnEn], ii) => {
      SKIN_TYPES.forEach(([sAr, sEn, sCat, sdAr, sdEn]) => {
        VARIANTS.forEach(([vAr, vEn, mult]) => {
          n += 1;
          const categories = sCat ? [...fam.cats, sCat] : [...fam.cats];
          const price = Math.round(((fam.basePrice + ii * 4) * mult) / 5) * 5;

          items.push({
            id: `skin-${String(n).padStart(4, "0")}`,
            categories,
            typeAr: fam.typeAr,
            typeEn: fam.typeEn,
            ingredientAr: iAr,
            ingredientEn: iEn,
            skinTypeAr: sAr,
            skinTypeEn: sEn,
            nameAr: sCat
              ? `${fam.baseAr} ${iAr} للبشرة ال${sAr} - ${vAr}`
              : `${fam.baseAr} ${iAr} لجميع أنواع البشرة - ${vAr}`,
            nameEn: sCat
              ? `${iEn} ${fam.baseEn} for ${sEn} Skin - ${vEn}`
              : `${iEn} ${fam.baseEn} for All Skin Types - ${vEn}`,
            descAr: `${bnAr} ${sdAr}`,
            descEn: `${bnEn} ${sdEn}`,
            tipAr: fam.tipAr,
            tipEn: fam.tipEn,
            price,
            accent: ACCENTS[(fi + ii) % ACCENTS.length],
          });
        });
      });
    });
  });

  return items;
}

export const RAW_SKINCARE_ITEMS: SkincareItem[] = buildItems();