import { Product } from "@/types/ecommerce";

export const PRODUCTS: Product[] = [
  // =========================================================
  // 1. PREGNANCY & MATERNITY (4 products)
  // =========================================================
  {
    id: "prod-maternity-pillow",
    slug: "cloudnest-u-shape-maternity-pillow",
    name: "CloudNest U-Shape Maternity Support Pillow",
    brand: "MamaLoom",
    category: "pregnancy-maternity",
    subcategory: "Support Gear",
    stages: ["trimester-1-3", "postpartum"],
    badge: "Best Seller",
    rating: 4.9,
    reviewCount: 214,
    shortDescription:
      "Full-body ergonomic U-curve pillow engineered to relieve hip, lower-back, and belly pressure during side sleeping.",
    description:
      "Designed with obstetric physiotherapists, the CloudNest U-Shape Pillow aligns your spine, cradles a growing bump, and transitions into a wrap-around nursing support cushion after birth.",
    highlights: [
      "Contoured 360° hip, lumbar & belly alignment",
      "Breathable cooling organic cotton zip-off cover",
      "Hypoallergenic micro-cluster fill holds loft all night",
      "Converts into a C-shape nursing cushion postpartum",
    ],
    inTheBox: ["U-Shape Inner Pillow", "Removable Organic Cover", "Storage Tote"],
    safetyTags: ["Organic Cotton", "Hypoallergenic", "Fragrance-Free"],
    ingredientsOrMaterials: [
      "Outer Cover: 100% GOTS-Certified Organic Cotton Jersey (300 GSM)",
      "Inner Liner: Unbleached breathable cotton percale",
      "Fill: OEKO-TEX Standard 100 recycled siliconized hollow fiber",
    ],
    usageAndDosage: [
      "Position the curved base under your head and tuck the side arms between knees and beneath the belly.",
      "Unzip outer cover and machine wash cold on gentle cycle; line dry to preserve softness.",
      "Postpartum: fold arms around your waist to elevate baby to comfortable latch height.",
    ],
    specs: [
      { label: "Dimensions", value: "145 × 78 × 20 cm" },
      { label: "Weight", value: "2.8 kg" },
      { label: "Cover Care", value: "Machine washable (30°C)" },
      { label: "Certification", value: "OEKO-TEX Standard 100 & GOTS" },
    ],
    faqs: [
      {
        question: "Does it fit on a standard queen bed?",
        answer: "Yes, its slim-wing profile leaves plenty of room for a partner on a standard queen or king mattress.",
      },
      {
        question: "Can I adjust the firmness?",
        answer: "Yes, an internal hidden zipper lets you add or remove fill around the neck and belly zones.",
      },
    ],
    variants: [
      { id: "oatmeal-std", label: "Warm Oatmeal", sublabel: "Standard 145cm", priceNpr: 4850, priceUsd: 36, stockStatus: "in-stock", swatchHex: "#E6DDD3" },
      { id: "sage-std", label: "Soft Sage", sublabel: "Standard 145cm", priceNpr: 4850, priceUsd: 36, stockStatus: "in-stock", swatchHex: "#C7D3CB" },
      { id: "oatmeal-cooling", label: "Cooling Bamboo", sublabel: "XL 155cm", priceNpr: 5600, priceUsd: 42, stockStatus: "in-stock", swatchHex: "#F0ECE6" },
    ],
    visual: { silhouette: "pillow", bgFrom: "#F4EFEA", bgTo: "#E7DDD2", accent: "#8C5E45", labelTag: "Support" },
    image: "/images/products/prod-maternity-pillow.jpg",
    bundleProductIds: ["prod-belly-butter", "prod-support-belt", "prod-postpartum-kit"],
    featured: true,
    createdAt: "2026-10-01",
  },
  {
    id: "prod-prenatal-dha",
    slug: "purebloom-prenatal-dha-folate",
    name: "PureBloom Prenatal + Methylfolate & Algae DHA",
    brand: "NurtureLab",
    category: "pregnancy-maternity",
    subcategory: "Prenatal Wellness",
    stages: ["trimester-1-3", "postpartum"],
    badge: "OB-GYN Formulated",
    rating: 4.8,
    reviewCount: 162,
    shortDescription:
      "Gentle, nausea-friendly daily prenatal capsules with methylated folate, chelated iron, and plant-based DHA.",
    description:
      "Formulated without fishy aftertaste or synthetic dyes. Combines bioavailable 5-MTHF folate, gentle bisglycinate iron, choline, and 300mg vegan algae DHA to support fetal brain and neural development.",
    highlights: [
      "800 mcg active L-Methylfolate (5-MTHF)",
      "300 mg mercury-free plant algae DHA",
      "Gentle chelated iron — non-constipating",
      "Third-party tested for heavy metals & purity",
    ],
    inTheBox: ["60 Delayed-Release Capsules (30-Day Supply)", "Dosage Tracker Card"],
    safetyTags: ["Non-Toxic", "Fragrance-Free", "Hypoallergenic"],
    isOtcHealth: true,
    otcDisclaimer:
      "Dietary supplement. Consult your OB-GYN or healthcare provider before starting or changing prenatal vitamins, especially if taking prescription medication.",
    ingredientsOrMaterials: [
      "Folate (as L-5-Methyltetrahydrofolate): 800 mcg DFE",
      "Algal DHA (Schizochytrium sp.): 300 mg",
      "Iron (as Ferrous Bisglycinate Chelate): 27 mg",
      "Choline Bitartrate, Vitamin D3 (1000 IU), Vitamin B12, Iodine",
    ],
    usageAndDosage: [
      "Take 2 capsules daily with a meal and a full glass of water.",
      "Suitable from preconception through all 3 trimesters and breastfeeding.",
      "Store in a cool, dry place below 25°C away from direct sunlight.",
    ],
    specs: [
      { label: "Serving Size", value: "2 capsules / day" },
      { label: "Capsule Type", value: "Vegan delayed-release cellulose" },
      { label: "Allergens", value: "Free from fish, dairy, soy, gluten" },
    ],
    faqs: [
      {
        question: "Will these cause morning sickness nausea?",
        answer: "Delayed-release capsules bypass the stomach and dissolve in the small intestine, minimizing nausea.",
      },
    ],
    variants: [
      { id: "30-day", label: "30-Day Bottle", sublabel: "60 Capsules", priceNpr: 2450, priceUsd: 19, stockStatus: "in-stock" },
      { id: "90-day", label: "Trimester Pack", sublabel: "180 Capsules (Save 12%)", priceNpr: 6450, priceUsd: 49, stockStatus: "in-stock" },
    ],
    visual: { silhouette: "remedy", bgFrom: "#F5F1E9", bgTo: "#E7DFCF", accent: "#6F5838", labelTag: "Prenatal" },
    image: "/images/products/prod-prenatal-dha.jpg",
    bundleProductIds: ["prod-maternity-pillow", "prod-belly-butter"],
    featured: true,
    createdAt: "2026-10-05",
  },
  {
    id: "prod-support-belt",
    slug: "aerolift-breathable-maternity-belly-band",
    name: "AeroLift Breathable Maternity Belly Support Band",
    brand: "MamaLoom",
    category: "pregnancy-maternity",
    subcategory: "Support Gear",
    stages: ["trimester-1-3", "postpartum"],
    rating: 4.7,
    reviewCount: 98,
    shortDescription:
      "Lightweight medical-grade mesh belt that lifts bump weight and eases pelvic & sacroiliac joint strain.",
    description:
      "Engineered with micro-perforated elastic panels that stay cool under everyday clothing. Dual micro-velcro straps adjust smoothly from week 16 through delivery and double as a gentle postpartum hip wrap.",
    highlights: [
      "Reduces lower-back and round-ligament pressure",
      "Soft snag-free velcro won't catch knitwear",
      "Breathable air-mesh prevents overheating",
      "Reversible for gentle postpartum pelvic support",
    ],
    inTheBox: ["AeroLift Support Band", "Wash Laundry Bag"],
    safetyTags: ["Hypoallergenic", "Hospital Grade", "Dermatologist Tested"],
    ingredientsOrMaterials: [
      "65% Breathable Nylon Air-Mesh, 25% Cotton Lining, 10% Medical Elastane",
      "Latex-free and nickel-free closures",
    ],
    usageAndDosage: [
      "Wrap the wide cushioned pad beneath the lower curve of your belly and secure behind the lower back.",
      "Wear for 2–4 hour intervals while walking or standing; remove while sleeping.",
    ],
    specs: [
      { label: "Size Range", value: "S/M (75–105 cm), L/XL (105–135 cm)" },
      { label: "Care", value: "Hand wash cold, air dry flat" },
    ],
    faqs: [
      {
        question: "Can I wear it directly on bare skin?",
        answer: "We recommend wearing it over a thin cotton tank or tee for maximum all-day comfort.",
      },
    ],
    variants: [
      { id: "sm-sand", label: "S / M — Sand", sublabel: "Belly 75–105cm", priceNpr: 1950, priceUsd: 15, stockStatus: "in-stock", swatchHex: "#DECBB8" },
      { id: "lxl-sand", label: "L / XL — Sand", sublabel: "Belly 105–135cm", priceNpr: 1950, priceUsd: 15, stockStatus: "in-stock", swatchHex: "#DECBB8" },
      { id: "sm-charcoal", label: "S / M — Charcoal", sublabel: "Belly 75–105cm", priceNpr: 1950, priceUsd: 15, stockStatus: "in-stock", swatchHex: "#3C4043" },
    ],
    visual: { silhouette: "apparel", bgFrom: "#F3EFEA", bgTo: "#E4DDD5", accent: "#5A6B5C", labelTag: "Support" },
    image: "/images/products/prod-support-belt.jpg",
    bundleProductIds: ["prod-maternity-pillow", "prod-belly-butter"],
    createdAt: "2026-10-08",
  },
  {
    id: "prod-belly-butter",
    slug: "botanica-ceramide-stretch-mark-belly-balm",
    name: "Botanica Ceramide & Shea Stretch Mark Belly Balm",
    brand: "KindSkin",
    category: "pregnancy-maternity",
    subcategory: "Prenatal Wellness",
    stages: ["trimester-1-3", "postpartum"],
    rating: 4.9,
    reviewCount: 141,
    shortDescription:
      "Rich, fragrance-free botanical balm with centella asiatica, oat ceramides, and unrefined shea to soothe stretching skin.",
    description:
      "Clinically tested for sensitive pregnancy skin. Absorbs cleanly without greasiness to calm itchy bellies and lock in 24-hour moisture across hips, thighs, and bust.",
    highlights: [
      "Zero essential oils, parabens, or synthetic fragrance",
      "Centella asiatica & vitamin E support skin elasticity",
      "Non-greasy whipped finish safe under cotton clothing",
      "Dermatologist tested for eczema-prone skin",
    ],
    inTheBox: ["200ml Glass Jar", "Wooden Applicator Spatula"],
    safetyTags: ["Fragrance-Free", "Dermatologist Tested", "Hypoallergenic", "Non-Toxic"],
    ingredientsOrMaterials: [
      "Butyrospermum Parkii (Organic Shea) Butter, Squalane, Avena Sativa (Oat) Kernel Oil",
      "Centella Asiatica Extract, Ceramide NP, Tocopherol (Vitamin E)",
    ],
    usageAndDosage: [
      "Warm a coin-sized amount between palms and massage gently in circular motions twice daily after showering.",
    ],
    specs: [
      { label: "Volume", value: "200 ml / 6.7 fl oz" },
      { label: "Shelf Life", value: "12 months after opening" },
    ],
    faqs: [
      {
        question: "Is it safe to use while breastfeeding?",
        answer: "Yes, it is 100% food-grade botanical and fragrance-free; wipe the nipple area gently before nursing.",
      },
    ],
    variants: [
      { id: "200ml", label: "200 ml Jar", sublabel: "Single", priceNpr: 1650, priceUsd: 13, stockStatus: "in-stock" },
      { id: "duo-pack", label: "Value Duo (2 × 200 ml)", sublabel: "Save 10%", priceNpr: 2950, priceUsd: 23, stockStatus: "in-stock" },
    ],
    visual: { silhouette: "balm", bgFrom: "#F6EFE8", bgTo: "#EBDDD0", accent: "#B57350", labelTag: "Skincare" },
    image: "/images/products/prod-belly-butter.jpg",
    bundleProductIds: ["prod-maternity-pillow", "prod-nipple-balm"],
    createdAt: "2026-10-12",
  },

  // =========================================================
  // 2. POSTPARTUM & MOTHER CARE (4 products)
  // =========================================================
  {
    id: "prod-postpartum-kit",
    slug: "fourth-trimester-postpartum-recovery-kit",
    name: "Fourth-Trimester Hospital & Postpartum Recovery Kit",
    brand: "CareNest",
    category: "postpartum-mother-care",
    subcategory: "Recovery Essentials",
    stages: ["trimester-1-3", "postpartum"],
    badge: "Hospital Bag #1",
    rating: 4.9,
    reviewCount: 276,
    shortDescription:
      "Complete 5-step hospital-grade recovery box: upside-down peri bottle, cooling pad liners, witch hazel foam, and mesh briefs.",
    description:
      "Packed in order of use so exhausted new mothers never have to guess. Developed with labor & delivery nurses to bring immediate cooling relief and gentle hygiene during the first two weeks home.",
    highlights: [
      "Angled 360° ergonomic peri-wash bottle (450 ml)",
      "6 instant ice-maxi absorbent cooling pads",
      "Alcohol-free witch hazel & aloe soothing foam",
      "4 ultra-soft high-waist disposable recovery briefs",
    ],
    inTheBox: [
      "Upside-Down Peri Bottle",
      "6 Cooling Ice Maxi Pads",
      "Witch Hazel Foam (150 ml)",
      "4 High-Waist Mesh Briefs",
      "Waterproof Bathroom Caddy",
    ],
    safetyTags: ["Hospital Grade", "Fragrance-Free", "Dermatologist Tested", "Hypoallergenic"],
    ingredientsOrMaterials: [
      "Foam: Distilled Witch Hazel, Organic Aloe Barbadensis, Chamomile Extract, Glycerin",
      "Briefs: Breathable latex-free microfiber mesh",
      "Peri Bottle: Medical-grade BPA-free EVA",
    ],
    usageAndDosage: [
      "Fill peri bottle with lukewarm water for gentle cleansing after each restroom visit.",
      "Crack and shake cooling pad to activate cold therapy; apply 1–2 pumps of witch hazel foam on top.",
      "Suitable for both vaginal delivery and high-waist C-section incision comfort.",
    ],
    specs: [
      { label: "Recovery Window", value: "Days 1–14 postpartum" },
      { label: "Brief Sizing", value: "One-size stretchy (Waist 70–130 cm)" },
    ],
    faqs: [
      {
        question: "Is this kit suitable after a C-section?",
        answer: "Yes—the briefs sit comfortably above the incision line, and the peri bottle reduces bending.",
      },
    ],
    variants: [
      { id: "essential-kit", label: "Essential Kit (14 pieces)", sublabel: "Vaginal & C-Section", priceNpr: 3900, priceUsd: 29, stockStatus: "in-stock" },
      { id: "deluxe-kit", label: "Deluxe Kit + Sitz Bath", sublabel: "22 pieces", priceNpr: 5400, priceUsd: 41, stockStatus: "in-stock" },
    ],
    visual: { silhouette: "kit", bgFrom: "#F5ECEA", bgTo: "#E9D9D5", accent: "#8A4640", labelTag: "Recovery" },
    image: "/images/products/prod-postpartum-kit.jpg",
    bundleProductIds: ["prod-nipple-balm", "prod-wearable-pump", "prod-organic-kimono"],
    featured: true,
    createdAt: "2026-10-14",
  },
  {
    id: "prod-wearable-pump",
    slug: "quietflow-hands-free-wearable-breast-pump",
    name: "QuietFlow Hands-Free Wearable Breast Pump",
    brand: "LactaPure",
    category: "postpartum-mother-care",
    subcategory: "Nursing & Pumping",
    stages: ["postpartum", "newborn", "infant-3-12m"],
    badge: "Whisper Quiet",
    rating: 4.8,
    reviewCount: 189,
    shortDescription:
      "Cordless in-bra electric breast pump with hospital-grade 280 mmHg suction, 3 modes, and <42 dB noise level.",
    description:
      "Pump while holding your baby, working, or resting. Food-grade liquid silicone flanges mold gently without pinching, and the 4-part dishwasher-safe cup assembly cleans in under two minutes.",
    highlights: [
      "3 smart modes: Stimulation, Expression & Mixed",
      "9 customizable suction levels with memory recall",
      "Whisper-quiet motor (<42 dB) won't wake a sleeping newborn",
      "USB-C rechargeable — 5 full sessions per charge",
    ],
    inTheBox: [
      "Pump Motor Unit",
      "180 ml Milk Collector Cup",
      "24 mm Flange + 19 mm & 21 mm Inserts",
      "USB-C Cable & Silicone Dust Cap",
    ],
    safetyTags: ["BPA-Free", "Hospital Grade", "Non-Toxic"],
    ingredientsOrMaterials: [
      "100% Food-Grade Platinum Silicone (BPA, BPS, Phthalate-free)",
      "Tritan™ shatter-resistant collector cup",
    ],
    usageAndDosage: [
      "Sterilize silicone parts in boiling water or steam sterilizer for 5 minutes before first use.",
      "Select flange insert matching nipple diameter + 2 mm for pain-free output.",
      "Never submerge the electric motor unit; wipe with a damp cloth only.",
    ],
    specs: [
      { label: "Max Suction", value: "280 mmHg" },
      { label: "Noise Level", value: "40–42 dB" },
      { label: "Battery", value: "1200 mAh USB-C (120 mins runtime)" },
      { label: "Warranty", value: "1-year motor replacement" },
    ],
    faqs: [
      {
        question: "Are extra flange sizes included?",
        answer: "Yes, every box includes 24 mm standard plus 19 mm and 21 mm silicone inserts.",
      },
    ],
    variants: [
      { id: "single-pump", label: "Single Pump", sublabel: "1 Motor + Cup", priceNpr: 6800, priceUsd: 52, stockStatus: "in-stock" },
      { id: "double-pump", label: "Double Pump Set", sublabel: "2 Motors + Carry Case", priceNpr: 12400, priceUsd: 94, stockStatus: "in-stock" },
    ],
    visual: { silhouette: "pump", bgFrom: "#F0EFEA", bgTo: "#E1DED4", accent: "#2C594D", labelTag: "Nursing" },
    image: "/images/products/prod-wearable-pump.jpg",
    bundleProductIds: ["prod-nipple-balm", "prod-anticolic-bottle-set", "prod-postpartum-kit"],
    featured: true,
    createdAt: "2026-10-16",
  },
  {
    id: "prod-nipple-balm",
    slug: "soothepure-organic-lanolin-free-nipple-balm",
    name: "SoothePure Organic Lanolin-Free Nipple Butter",
    brand: "KindSkin",
    category: "postpartum-mother-care",
    subcategory: "Postpartum Skincare",
    stages: ["postpartum", "newborn"],
    rating: 4.9,
    reviewCount: 203,
    shortDescription:
      "Food-grade organic calendula and cocoa butter balm that calms sore nursing skin—no wipe-off needed before feeds.",
    description:
      "Crafted from 100% edible organic plant oils and calendula flower extract. Safe for baby to ingest in trace amounts, so you never have to wash it off before latching.",
    highlights: [
      "Zero lanolin, petroleum, or synthetic fragrance",
      "Safe for baby — no wiping required before nursing",
      "Organic calendula accelerates skin barrier repair",
      "Doubles as a gentle lip & dry-cheek balm",
    ],
    inTheBox: ["60 ml Airless Hygienic Tube"],
    safetyTags: ["Fragrance-Free", "Hypoallergenic", "Dermatologist Tested", "Non-Toxic"],
    ingredientsOrMaterials: [
      "Organic Olive Fruit Oil, Organic Beeswax, Organic Cocoa Seed Butter",
      "Organic Shea Butter, Calendula Officinalis Flower Extract",
    ],
    usageAndDosage: [
      "Apply a pea-sized drop after every feeding or pumping session.",
      "Safe for daily preventive use starting in late third trimester.",
    ],
    specs: [
      { label: "Volume", value: "60 ml / 2 fl oz" },
      { label: "Certification", value: "USDA Organic Ingredients" },
    ],
    faqs: [
      {
        question: "Does it stain nursing bras?",
        answer: "Its lightweight butter texture absorbs rapidly; pairing with washable nursing pads keeps delicate fabrics spotless.",
      },
    ],
    variants: [
      { id: "60ml", label: "60 ml Tube", sublabel: "Single", priceNpr: 1150, priceUsd: 9, stockStatus: "in-stock" },
      { id: "2-pack", label: "2-Pack Bundle", sublabel: "Home + Diaper Bag", priceNpr: 2100, priceUsd: 16, stockStatus: "in-stock" },
    ],
    visual: { silhouette: "balm", bgFrom: "#F5F0EA", bgTo: "#E9DFD3", accent: "#B87A4B", labelTag: "Nursing Care" },
    image: "/images/products/prod-nipple-balm.jpg",
    bundleProductIds: ["prod-postpartum-kit", "prod-wearable-pump"],
    createdAt: "2026-10-18",
  },
  {
    id: "prod-nursing-pads",
    slug: "cloudsoft-bamboo-reusable-nursing-pads",
    name: "CloudSoft Organic Bamboo Nursing Pads (12-Pack)",
    brand: "LactaPure",
    category: "postpartum-mother-care",
    subcategory: "Nursing & Pumping",
    stages: ["postpartum", "newborn", "infant-3-12m"],
    rating: 4.8,
    reviewCount: 118,
    shortDescription:
      "3-layer contoured bamboo-velour breast pads with leak-proof breathable backing and mesh laundry bag.",
    description:
      "Silky bamboo terry rests against tender skin while a hidden microfiber core locks in overnight let-downs without feeling damp or bulky under tees.",
    highlights: [
      "Contoured 3D cup shape stays invisible under bras",
      "Ultra-absorbent core + breathable waterproof PUL layer",
      "12 pads (6 pairs) with zippered mesh wash bag",
      "Washable up to 150+ cycles",
    ],
    inTheBox: ["12 Contoured Bamboo Pads", "Organic Mesh Wash Bag", "Wet-Dry Travel Pouch"],
    safetyTags: ["Organic Cotton", "Hypoallergenic", "Fragrance-Free"],
    ingredientsOrMaterials: [
      "Skin Layer: 80% Organic Bamboo Viscose, 20% Organic Cotton",
      "Core: High-absorption microfiber; Backing: Breathable TPU",
    ],
    usageAndDosage: [
      "Place soft bamboo side against skin inside nursing bra; swap every 4–6 hours or when damp.",
      "Wash inside included mesh bag at 40°C; avoid fabric softeners to maintain absorbency.",
    ],
    specs: [
      { label: "Diameter", value: "12 cm contoured" },
      { label: "Pack Count", value: "12 pads (6 pairs)" },
    ],
    faqs: [
      {
        question: "Are they absorbent enough for overnight use?",
        answer: "Yes, the 3-layer core holds up to 45 ml per pad for heavy overnight let-down.",
      },
    ],
    variants: [
      { id: "12-pack-natural", label: "12-Pack — Natural Cream", sublabel: "12 cm Standard", priceNpr: 1450, priceUsd: 11, stockStatus: "in-stock", swatchHex: "#F3EDE2" },
      { id: "12-pack-blush", label: "12-Pack — Dusty Rose", sublabel: "12 cm Standard", priceNpr: 1450, priceUsd: 11, stockStatus: "in-stock", swatchHex: "#E7CFCB" },
    ],
    visual: { silhouette: "apparel", bgFrom: "#F4F0EC", bgTo: "#E7DFD8", accent: "#7E5B52", labelTag: "Bamboo" },
    image: "/images/products/prod-nursing-pads.jpg",
    bundleProductIds: ["prod-nipple-balm", "prod-wearable-pump"],
    createdAt: "2026-10-19",
  },

  // =========================================================
  // 3. BABY APPAREL (4 products)
  // =========================================================
  {
    id: "prod-organic-kimono",
    slug: "littleleaf-organic-cotton-kimono-bodysuit-set",
    name: "LittleLeaf GOTS Organic Kimono Bodysuit Set (3-Pack)",
    brand: "LittleLeaf",
    category: "baby-apparel",
    subcategory: "0–3m Newborn",
    stages: ["newborn", "infant-3-12m"],
    badge: "100% GOTS Organic",
    rating: 4.9,
    reviewCount: 245,
    shortDescription:
      "Side-snap wrap kimono bodysuits in buttery organic interlock cotton—no over-the-head dressing for delicate newborns.",
    description:
      "Designed specifically for umbilical cord healing and easy midnight diaper changes. Features fold-over scratch mittens, flatlock seams, and nickel-free snaps.",
    highlights: [
      "Side-wrap kimono cut avoids pulling over baby's head",
      "Integrated fold-over scratch mittens on 0–3m & 3–6m",
      "100% GOTS-certified undyed & low-impact dyed cotton",
      "Tagless printed neck label prevents irritation",
    ],
    inTheBox: ["3 Organic Kimono Bodysuits (Oat, Sage, Warm White)"],
    safetyTags: ["Organic Cotton", "Hypoallergenic", "Non-Toxic", "Dermatologist Tested"],
    ingredientsOrMaterials: [
      "100% GOTS-Certified Organic Combed Cotton Interlock (200 GSM)",
      "Nickel-free & lead-free ring snaps",
    ],
    usageAndDosage: [
      "Lay bodysuit flat, place baby on top, wrap inner tie and snap side closures.",
      "Machine wash warm with fragrance-free baby detergent; tumble dry low.",
    ],
    specs: [
      { label: "Fabric Weight", value: "200 GSM all-season interlock" },
      { label: "Sizes", value: "0–3m, 3–6m, 6–12m" },
    ],
    faqs: [
      {
        question: "Do these shrink after washing?",
        answer: "Pre-washed during manufacturing to keep shrinkage under 3%.",
      },
    ],
    variants: [
      { id: "0-3m", label: "0–3 Months", sublabel: "Up to 6 kg", priceNpr: 2250, priceUsd: 17, stockStatus: "in-stock", swatchHex: "#E8E2D7" },
      { id: "3-6m", label: "3–6 Months", sublabel: "6–8 kg", priceNpr: 2250, priceUsd: 17, stockStatus: "in-stock", swatchHex: "#C9D6CE" },
      { id: "6-12m", label: "6–12 Months", sublabel: "8–10.5 kg", priceNpr: 2400, priceUsd: 18, stockStatus: "in-stock", swatchHex: "#E4D3C8" },
    ],
    visual: { silhouette: "onesie", bgFrom: "#EFF4F0", bgTo: "#DDE8E1", accent: "#2A5B47", labelTag: "Organic" },
    image: "/images/products/prod-organic-kimono.jpg",
    bundleProductIds: ["prod-muslin-swaddle", "prod-two-way-sleeper", "prod-postpartum-kit"],
    featured: true,
    createdAt: "2026-10-20",
  },
  {
    id: "prod-two-way-sleeper",
    slug: "snugzip-two-way-zipper-footed-romper",
    name: "SnugZip Two-Way Zipper Organic Footed Sleeper",
    brand: "LittleLeaf",
    category: "baby-apparel",
    subcategory: "3–12m Bodysuits",
    stages: ["newborn", "infant-3-12m", "toddler"],
    rating: 4.9,
    reviewCount: 173,
    shortDescription:
      "Full-length two-way YKK zipper romper that unzips from the ankle up so baby's chest stays warm during 2 AM diaper changes.",
    description:
      "Soft brushed organic cotton-modal blend with a cushioned chin zipper guard and grippy silicone dots on the soles for sizes 6–24m.",
    highlights: [
      "Two-way zipper for rapid bottom-up diaper changes",
      "Padded chin tab protects delicate necks",
      "Anti-slip foot grips on 6–12m & 12–24m sizes",
      "Stretchy rib cuffs grow with baby",
    ],
    inTheBox: ["1 Two-Way Zipper Footed Sleeper"],
    safetyTags: ["Organic Cotton", "Hypoallergenic", "Non-Toxic"],
    ingredientsOrMaterials: [
      "70% Organic Cotton, 25% Beechwood Modal, 5% Elastane",
    ],
    usageAndDosage: [
      "Zip closed before machine washing to protect fabric and zipper teeth.",
    ],
    specs: [
      { label: "Zipper", value: "Covered two-way YKK nylon coil" },
      { label: "Sizes", value: "0–3m, 6–12m, 12–24m" },
    ],
    faqs: [
      {
        question: "Is it warm enough for winter nights?",
        answer: "Yes, pair with a 1.0–2.5 TOG sleep sack depending on room temperature.",
      },
    ],
    variants: [
      { id: "0-3m-clay", label: "0–3m — Warm Clay", sublabel: "With mittens", priceNpr: 1650, priceUsd: 13, stockStatus: "in-stock", swatchHex: "#CFA088" },
      { id: "6-12m-sage", label: "6–12m — Forest Sage", sublabel: "Grip soles", priceNpr: 1750, priceUsd: 14, stockStatus: "in-stock", swatchHex: "#7A9484" },
      { id: "12-24m-oat", label: "12–24m — Oat Heather", sublabel: "Grip soles", priceNpr: 1850, priceUsd: 14, stockStatus: "in-stock", swatchHex: "#DDD5C7" },
    ],
    visual: { silhouette: "onesie", bgFrom: "#F4EFEA", bgTo: "#E8DDD3", accent: "#9C6147", labelTag: "2-Way Zip" },
    image: "/images/products/prod-two-way-sleeper.jpg",
    bundleProductIds: ["prod-muslin-swaddle", "prod-organic-kimono"],
    createdAt: "2026-10-21",
  },
  {
    id: "prod-muslin-swaddle",
    slug: "breezeloom-organic-muslin-swaddle-wraps",
    name: "BreezeLoom Organic Cotton Muslin Swaddles (2-Pack)",
    brand: "LittleLeaf",
    category: "baby-apparel",
    subcategory: "Swaddles & Sleep",
    stages: ["newborn", "infant-3-12m"],
    badge: "Breathable Weave",
    rating: 4.8,
    reviewCount: 156,
    shortDescription:
      "Oversized 120 × 120 cm open-weave organic muslin wraps that regulate newborn temperature and soften with every wash.",
    description:
      "Open-weave double-gauze cotton prevents overheating while recreating womb-like security. Doubles as a nursing cover, stroller sunshade, or tummy-time mat.",
    highlights: [
      "Generous 120 × 120 cm square for effortless swaddling",
      "Breathable open weave lowers overheating risk",
      "Gets noticeably softer after every wash",
      "Multi-use: swaddle, burp cloth, stroller shade",
    ],
    inTheBox: ["2 Oversized Muslin Swaddles (Botanical + Solid Sand)"],
    safetyTags: ["Organic Cotton", "Hypoallergenic", "Non-Toxic"],
    ingredientsOrMaterials: ["100% GOTS-Certified Organic Cotton Double-Gauze Muslin"],
    usageAndDosage: [
      "Swaddle snugly around arms while keeping hips loose in a natural frog-leg position.",
      "Stop swaddling as soon as baby shows signs of rolling over (typically 8–12 weeks).",
    ],
    specs: [
      { label: "Dimensions", value: "120 × 120 cm" },
      { label: "TOG Equivalent", value: "0.5 TOG lightweight" },
    ],
    faqs: [
      {
        question: "Are these hip-healthy?",
        answer: "Yes, the generous size allows plenty of room for natural hip flexion when wrapped correctly.",
      },
    ],
    variants: [
      { id: "botanical-2pk", label: "Botanical & Sand (2-Pack)", sublabel: "120 × 120 cm", priceNpr: 1850, priceUsd: 14, stockStatus: "in-stock", swatchHex: "#D5DFD5" },
      { id: "terracotta-2pk", label: "Terracotta & Cream (2-Pack)", sublabel: "120 × 120 cm", priceNpr: 1850, priceUsd: 14, stockStatus: "in-stock", swatchHex: "#DFB8A5" },
    ],
    visual: { silhouette: "blanket", bgFrom: "#EDF3EF", bgTo: "#DCE7E0", accent: "#3B6B56", labelTag: "Swaddle" },
    image: "/images/products/prod-muslin-swaddle.jpg",
    bundleProductIds: ["prod-organic-kimono", "prod-two-way-sleeper"],
    createdAt: "2026-10-22",
  },
  {
    id: "prod-toddler-set",
    slug: "playday-organic-waffle-toddler-lounge-set",
    name: "PlayDay Organic Waffle Knit Toddler 2-Piece Set",
    brand: "LittleLeaf",
    category: "baby-apparel",
    subcategory: "3–12m Bodysuits",
    stages: ["infant-3-12m", "toddler"],
    rating: 4.8,
    reviewCount: 84,
    shortDescription:
      "Textured organic cotton waffle pullover and elastic-waist jogger built for crawling, climbing, and cozy naps.",
    description:
      "Reinforced knee stitching and a gentle rolled waistband that never digs into active toddler tummies. Breathable thermal waffle texture transitions effortlessly from playroom to outings.",
    highlights: [
      "Soft rolled elastic waist for diaper-friendly comfort",
      "Breathable organic cotton waffle texture",
      "Pre-shrunk and colorfast for frequent washing",
      "Unisex earthy palette mixes across the wardrobe",
    ],
    inTheBox: ["1 Waffle Knit Long-Sleeve Top", "1 Matching Relaxed Jogger"],
    safetyTags: ["Organic Cotton", "Hypoallergenic", "Non-Toxic"],
    ingredientsOrMaterials: ["95% Organic Cotton Waffle Knit, 5% Elastane for recovery"],
    usageAndDosage: ["Machine wash cold inside-out; tumble dry low."],
    specs: [
      { label: "Sizes", value: "12–18m, 18–24m, 2–3y" },
      { label: "Season", value: "Autumn / Spring / Cool Indoor" },
    ],
    faqs: [
      {
        question: "Does it fit over cloth diapers?",
        answer: "Yes, the relaxed jogger seat easily accommodates both disposable and cloth diapers.",
      },
    ],
    variants: [
      { id: "12-18m-moss", label: "12–18m — Moss", sublabel: "2-Piece Set", priceNpr: 2150, priceUsd: 16, stockStatus: "in-stock", swatchHex: "#7A8C74" },
      { id: "18-24m-moss", label: "18–24m — Moss", sublabel: "2-Piece Set", priceNpr: 2150, priceUsd: 16, stockStatus: "in-stock", swatchHex: "#7A8C74" },
      { id: "2-3y-ochre", label: "2–3y — Warm Ochre", sublabel: "2-Piece Set", priceNpr: 2250, priceUsd: 17, stockStatus: "in-stock", swatchHex: "#C99A5B" },
    ],
    visual: { silhouette: "apparel", bgFrom: "#F3F1EA", bgTo: "#E5DFD0", accent: "#6B7B5C", labelTag: "Toddler" },
    image: "/images/products/prod-toddler-set.jpg",
    bundleProductIds: ["prod-silicone-weaning-set", "prod-board-books"],
    createdAt: "2026-10-23",
  },

  // =========================================================
  // 4. FEEDING & NUTRITION (4 products)
  // =========================================================
  {
    id: "prod-anticolic-bottle-set",
    slug: "purevent-borosilicate-anti-colic-bottle-set",
    name: "PureVent Borosilicate Glass Anti-Colic Bottle Set",
    brand: "FeedWell",
    category: "feeding-nutrition",
    subcategory: "Bottles & Utensils",
    stages: ["newborn", "infant-3-12m"],
    badge: "Zero Microplastics",
    rating: 4.9,
    reviewCount: 231,
    shortDescription:
      "Thermal-shock resistant borosilicate glass bottles with internal air-free vent valves to reduce colic, gas, and spit-up.",
    description:
      "Breast-like slow-flow silicone nipple encourages smooth combination feeding while the dual-channel vent keeps air bubbles out of baby's tummy.",
    highlights: [
      "Medical-grade borosilicate glass — zero microplastic leaching",
      "Dual anti-colic air vents clinically shown to cut gas",
      "Wide-neck opening for effortless scrubbing & formula scooping",
      "Includes removable shock-absorbing silicone sleeves",
    ],
    inTheBox: [
      "2 × 160 ml Glass Bottles (Slow Flow 0m+)",
      "2 × 240 ml Glass Bottles (Medium Flow 3m+)",
      "2 Protective Silicone Sleeves & Vent Brush",
    ],
    safetyTags: ["BPA-Free", "Pediatrician Tested", "Non-Toxic", "Hospital Grade"],
    ingredientsOrMaterials: [
      "Bottle: Thermal-shock Borosilicate Glass (up to 180°C)",
      "Nipple & Sleeve: 100% Platinum-Cured Liquid Silicone",
    ],
    usageAndDosage: [
      "Sterilize bottles and nipples before first use via steam, UV, or boiling water (5 mins).",
      "Inspect silicone nipples before each feed and replace every 2–3 months.",
    ],
    specs: [
      { label: "Capacities", value: "160 ml (5 oz) & 240 ml (8 oz)" },
      { label: "Sterilization", value: "Boiling, Steam, UV & Dishwasher safe" },
    ],
    faqs: [
      {
        question: "Can these bottles go straight from fridge to bottle warmer?",
        answer: "Yes, borosilicate glass handles rapid temperature transitions safely.",
      },
    ],
    variants: [
      { id: "starter-4pk", label: "4-Bottle Starter Set", sublabel: "2×160ml + 2×240ml", priceNpr: 3450, priceUsd: 26, stockStatus: "in-stock" },
      { id: "twin-160ml", label: "Newborn 2-Pack (160 ml)", sublabel: "Slow Flow 0m+", priceNpr: 1850, priceUsd: 14, stockStatus: "in-stock" },
    ],
    visual: { silhouette: "bottle", bgFrom: "#F5F2E8", bgTo: "#EAE3CE", accent: "#8C6D32", labelTag: "Glass" },
    image: "/images/products/prod-anticolic-bottle-set.jpg",
    bundleProductIds: ["prod-wearable-pump", "prod-gentle-formula", "prod-infrared-thermometer"],
    featured: true,
    createdAt: "2026-10-24",
  },
  {
    id: "prod-gentle-formula",
    slug: "meadowstart-organic-a2-infant-formula",
    name: "MeadowStart Organic A2 Grass-Fed Infant Formula",
    brand: "MeadowStart",
    category: "feeding-nutrition",
    subcategory: "Infant Formula",
    stages: ["newborn", "infant-3-12m"],
    badge: "Clean Label",
    rating: 4.8,
    reviewCount: 147,
    shortDescription:
      "Gentle A2 beta-casein whole milk infant formula with prebiotic GOS, DHA/ARA, and zero palm oil or corn syrup.",
    description:
      "Crafted from grass-fed organic A2 milk for easier tummy digestion. Nutritionally complete to support healthy growth from birth to 12 months when supplementing or formula-feeding.",
    highlights: [
      "100% A2 whole milk protein — gentle on sensitive tummies",
      "No palm oil, maltodextrin, or corn syrup solids",
      "Enriched with DHA, ARA, iron & prebiotic GOS",
      "Clean Label Project Purity Award certified",
    ],
    inTheBox: ["800 g Sealed Tin", "Hygienic Clip-In Measuring Scoop"],
    safetyTags: ["Pediatrician Tested", "Non-Toxic"],
    isOtcHealth: true,
    otcDisclaimer:
      "Important Notice: Breast milk is best for babies. Consult your pediatrician before choosing or switching infant formula.",
    ingredientsOrMaterials: [
      "Organic Skim A2 Milk, Organic Lactose, Organic High-Oleic Sunflower & Coconut Oils",
      "Galacto-oligosaccharides (GOS), Schizochytrium DHA, Vitamins A, C, D3, E, Iron, Zinc",
    ],
    usageAndDosage: [
      "Boil fresh drinking water and cool to ~40°C before mixing.",
      "Add 1 level scoop (4.3 g) per 30 ml (1 fl oz) of water; shake until dissolved.",
      "Use prepared feed within 1 hour; discard unfinished formula.",
    ],
    specs: [
      { label: "Net Weight", value: "800 g (Makes ~6.2 L)" },
      { label: "Stages", value: "Stage 1 (0–6m), Stage 2 (6–12m)" },
    ],
    faqs: [
      {
        question: "How long does an opened tin stay fresh?",
        answer: "Keep tightly sealed in a cool dry pantry and use within 30 days of opening.",
      },
    ],
    variants: [
      { id: "stage-1-800g", label: "Stage 1 (0–6 Months)", sublabel: "800 g Tin", priceNpr: 3200, priceUsd: 24, stockStatus: "in-stock" },
      { id: "stage-2-800g", label: "Stage 2 (6–12 Months)", sublabel: "800 g Tin", priceNpr: 3200, priceUsd: 24, stockStatus: "in-stock" },
      { id: "stage-1-2pk", label: "Stage 1 Twin Pack", sublabel: "2 × 800 g (Save 6%)", priceNpr: 6000, priceUsd: 45, stockStatus: "in-stock" },
    ],
    visual: { silhouette: "formula", bgFrom: "#F7F3E6", bgTo: "#EBE2C9", accent: "#7E6428", labelTag: "A2 Organic" },
    image: "/images/products/prod-gentle-formula.jpg",
    bundleProductIds: ["prod-anticolic-bottle-set", "prod-silicone-weaning-set"],
    createdAt: "2026-10-25",
  },
  {
    id: "prod-organic-puree-box",
    slug: "harvestspoon-organic-first-foods-puree-box",
    name: "HarvestSpoon Organic First Foods Purée Variety Box (12-Pack)",
    brand: "MeadowStart",
    category: "feeding-nutrition",
    subcategory: "Organic Baby Food",
    stages: ["infant-3-12m", "toddler"],
    rating: 4.9,
    reviewCount: 132,
    shortDescription:
      "Cold-pressed organic vegetable, lentil, and sprouted grain pouches—zero added sugar, salt, or preservatives.",
    description:
      "Batch-tested for heavy metals to strict baby-food standards. Balanced savory-first recipes train developing palates beyond sweet fruit purees.",
    highlights: [
      "4 savory-first blends: Sweet Potato Lentil, Spinach Pear, Oat Mango, Pumpkin Quinoa",
      "Every batch lab-screened for heavy metals",
      "Zero added sugar, concentrates, or artificial thickeners",
      "BPA-free resealable pouches with anti-choke safety caps",
    ],
    inTheBox: ["12 × 110 g Organic Pouches (3 of each flavor)"],
    safetyTags: ["BPA-Free", "Non-Toxic", "Pediatrician Tested"],
    ingredientsOrMaterials: [
      "100% Certified Organic Vegetables, Fruits, Red Lentils, Sprouted Quinoa & Cold-Pressed Olive Oil",
    ],
    usageAndDosage: [
      "Squeeze onto a soft silicone spoon for 6m+ babies or serve supervised straight from pouch for 10m+.",
      "Refrigerate after opening and consume within 24 hours.",
    ],
    specs: [
      { label: "Age Suitability", value: "6+ months" },
      { label: "Pack Size", value: "12 × 110 g pouches" },
    ],
    faqs: [
      {
        question: "Do they need refrigeration before opening?",
        answer: "No, shelf-stable until opened thanks to gentle flash-pasteurization.",
      },
    ],
    variants: [
      { id: "6m-stage1", label: "Stage 1 Smooth (6m+)", sublabel: "12 Pouches", priceNpr: 2350, priceUsd: 18, stockStatus: "in-stock" },
      { id: "9m-stage2", label: "Stage 2 Textured (9m+)", sublabel: "12 Pouches", priceNpr: 2450, priceUsd: 19, stockStatus: "in-stock" },
    ],
    visual: { silhouette: "formula", bgFrom: "#F5F2E9", bgTo: "#E7DFCA", accent: "#6B8042", labelTag: "6m+ Organic" },
    image: "/images/products/prod-organic-puree-box.jpg",
    bundleProductIds: ["prod-silicone-weaning-set", "prod-toddler-set"],
    createdAt: "2026-10-26",
  },
  {
    id: "prod-silicone-weaning-set",
    slug: "stayput-suction-silicone-weaning-dinnerware",
    name: "StayPut Platinum Silicone Suction Weaning Set (6-Piece)",
    brand: "FeedWell",
    category: "feeding-nutrition",
    subcategory: "Bottles & Utensils",
    stages: ["infant-3-12m", "toddler"],
    badge: "BLW Favorite",
    rating: 4.8,
    reviewCount: 164,
    shortDescription:
      "Heavy-grip suction divided plate, bowl, catch-pocket bib, open trainer cup, and gum-safe spoons in LFGB platinum silicone.",
    description:
      "Built for baby-led weaning without flying plates. High-suction base locks firmly to highchair trays while zero-odor platinum silicone resists soap taste.",
    highlights: [
      "Strong suction base prevents plate flipping",
      "Wide food-catcher bib pocket wipes clean in seconds",
      "Soft-tip spoons protect tender teething gums",
      "Microwave, freezer, and top-rack dishwasher safe",
    ],
    inTheBox: [
      "Divided Suction Plate",
      "Deep Suction Bowl",
      "Adjustable Pocket Bib",
      "Weighted Open Cup",
      "2 Gum-Safe Spoons",
    ],
    safetyTags: ["BPA-Free", "Non-Toxic", "Pediatrician Tested"],
    ingredientsOrMaterials: ["100% LFGB European-Grade Platinum Silicone (No fillers, BPA, PVC, or phthalates)"],
    usageAndDosage: [
      "Press plate firmly onto a clean, dry smooth tray for maximum suction.",
      "Wash with unscented dish soap to keep silicone neutral-tasting.",
    ],
    specs: [
      { label: "Age Range", value: "6 months – 3 years" },
      { label: "Temp Tolerance", value: "-40°C to +220°C" },
    ],
    faqs: [
      {
        question: "Will it stick to wooden highchair trays?",
        answer: "Yes, on sealed smooth wood and all plastic trays; textured grain surfaces reduce suction slightly.",
      },
    ],
    variants: [
      { id: "sage-6pc", label: "Sage Green (6-Piece)", sublabel: "6m–3y", priceNpr: 2650, priceUsd: 20, stockStatus: "in-stock", swatchHex: "#9BB0A3" },
      { id: "terracotta-6pc", label: "Warm Terracotta (6-Piece)", sublabel: "6m–3y", priceNpr: 2650, priceUsd: 20, stockStatus: "in-stock", swatchHex: "#C98567" },
      { id: "oat-6pc", label: "Soft Oat (6-Piece)", sublabel: "6m–3y", priceNpr: 2650, priceUsd: 20, stockStatus: "in-stock", swatchHex: "#DFD7CA" },
    ],
    visual: { silhouette: "utensils", bgFrom: "#F5F0E8", bgTo: "#E7DDD0", accent: "#A36447", labelTag: "BLW Set" },
    image: "/images/products/prod-silicone-weaning-set.jpg",
    bundleProductIds: ["prod-organic-puree-box", "prod-toddler-set"],
    createdAt: "2026-10-27",
  },

  // =========================================================
  // 5. HEALTH & OTC CARE (4 products)
  // =========================================================
  {
    id: "prod-infrared-thermometer",
    slug: "non-contact-infrared-baby-thermometer",
    name: "MediCalm 1-Second Non-Contact Infrared Thermometer",
    brand: "MediCalm",
    category: "health-otc-care",
    subcategory: "Thermometers",
    stages: ["newborn", "infant-3-12m", "toddler"],
    badge: "Clinical Accuracy",
    rating: 4.9,
    reviewCount: 312,
    shortDescription:
      "Silent nighttime forehead & ear/surface infrared thermometer with 3-color fever alert and 32-reading memory.",
    description:
      "Check fever temperatures without waking a sleeping baby. Medical-grade German infrared sensor delivers ±0.2°C accuracy in 1 second, plus switches to surface mode for bath water and formula bottles.",
    highlights: [
      "1-second touchless reading with silent night mode",
      "Backlit 3-color fever screen (Green / Amber / Red)",
      "Dual mode: Forehead + Milk/Bath surface temperature",
      "Stores last 32 readings to share with your pediatrician",
    ],
    inTheBox: ["Infrared Thermometer", "2 × AAA Batteries", "Soft Storage Pouch", "Fever Reference Card"],
    safetyTags: ["Hospital Grade", "Pediatrician Tested", "BPA-Free"],
    isOtcHealth: true,
    otcDisclaimer:
      "Medical Monitoring Device: For infants under 3 months with any temperature ≥ 38.0°C (100.4°F), seek immediate pediatric medical attention. Does not replace clinical diagnosis.",
    ingredientsOrMaterials: [
      "Medical-grade ABS housing (BPA-free), German thermopile IR sensor",
      "CE & ISO 13485 certified medical device",
    ],
    usageAndDosage: [
      "Hold sensor 2–3 cm from the center of a clean, dry forehead and press Scan.",
      "Allow 15 minutes acclimatization if moving between extreme room temperatures.",
      "Toggle °C / °F using the side mode button.",
    ],
    specs: [
      { label: "Accuracy", value: "±0.2°C (35.0°C–42.0°C)" },
      { label: "Measurement Time", value: "1 second" },
      { label: "Memory", value: "32 temperature logs" },
      { label: "Warranty", value: "2-year replacement" },
    ],
    faqs: [
      {
        question: "Can I mute the beep at night?",
        answer: "Yes, tap the sound icon once to enable 100% silent reading with soft backlit display.",
      },
    ],
    variants: [
      { id: "standard-white", label: "Clinical White", sublabel: "Forehead + Surface", priceNpr: 2850, priceUsd: 22, stockStatus: "in-stock" },
      { id: "pro-dual", label: "Pro Dual (Forehead + Ear)", sublabel: "With Hygiene Caps", priceNpr: 3650, priceUsd: 28, stockStatus: "in-stock" },
    ],
    visual: { silhouette: "thermometer", bgFrom: "#EAF2F4", bgTo: "#D7E6EA", accent: "#1F5D6E", labelTag: "OTC Device" },
    image: "/images/products/prod-infrared-thermometer.jpg",
    bundleProductIds: ["prod-saline-nasal-mist", "prod-gripe-drops", "prod-anticolic-bottle-set"],
    featured: true,
    createdAt: "2026-10-28",
  },
  {
    id: "prod-saline-nasal-mist",
    slug: "clearbreeze-isotonic-saline-mist-aspirator",
    name: "ClearBreeze Isotonic Saline Mist & Nasal Aspirator Kit",
    brand: "MediCalm",
    category: "health-otc-care",
    subcategory: "Baby-Safe Remedies",
    stages: ["newborn", "infant-3-12m", "toddler"],
    badge: "Drug-Free Relief",
    rating: 4.9,
    reviewCount: 198,
    shortDescription:
      "Preservative-free 0.9% isotonic saline micro-mist paired with a pediatrician-designed hygiene-filter nasal aspirator.",
    description:
      "Clears stuffy newborn noses gently before feeds and bedtime so babies breathe and sleep comfortably—completely free of decongestant drugs or harsh propellants.",
    highlights: [
      "0.9% pharmaceutical-grade isotonic saline — zero stinging",
      "Ultra-fine safety nozzle sized for newborn nostrils",
      "Hygienic silicone aspirator with 10 replaceable filters",
      "Safe for unlimited daily use from Day 1",
    ],
    inTheBox: ["50 ml Isotonic Saline Micro-Mist", "Silicone Nasal Aspirator", "10 Hygiene Filters", "Travel Case"],
    safetyTags: ["Pediatrician Tested", "Fragrance-Free", "BPA-Free", "Hospital Grade"],
    isOtcHealth: true,
    otcDisclaimer:
      "OTC Hygiene & Relief Aid: Non-medicated saline. If congestion is accompanied by fever, labored breathing, or poor feeding, consult your pediatrician promptly.",
    ingredientsOrMaterials: [
      "Saline Mist: 0.9% Sodium Chloride in USP Purified Water (Preservative-free)",
      "Aspirator: Medical-grade BPA-free silicone & polypropylene",
    ],
    usageAndDosage: [
      "Administer 1 gentle spray or 1–2 drops per nostril before feeding or sleep.",
      "Wait 30 seconds to soften mucus, then gently suction with the aspirator.",
      "Wash aspirator tip with warm soapy water and replace hygiene filter after each use.",
    ],
    specs: [
      { label: "Age Suitability", value: "0 months+" },
      { label: "Mist Volume", value: "50 ml (~150 sprays)" },
    ],
    faqs: [
      {
        question: "Can mucus reach my mouth when using the aspirator?",
        answer: "No, the internal foam hygiene filter blocks 100% of mucus transfer.",
      },
    ],
    variants: [
      { id: "complete-kit", label: "Mist + Aspirator Kit", sublabel: "50 ml + 10 Filters", priceNpr: 1550, priceUsd: 12, stockStatus: "in-stock" },
      { id: "saline-refill", label: "Saline Mist Refill (2-Pack)", sublabel: "2 × 50 ml", priceNpr: 1250, priceUsd: 10, stockStatus: "in-stock" },
    ],
    visual: { silhouette: "remedy", bgFrom: "#EAF3F5", bgTo: "#D4E5EA", accent: "#226678", labelTag: "Drug-Free" },
    image: "/images/products/prod-saline-nasal-mist.jpg",
    bundleProductIds: ["prod-infrared-thermometer", "prod-gripe-drops"],
    createdAt: "2026-10-29",
  },
  {
    id: "prod-gripe-drops",
    slug: "calmtummy-organic-chamomile-gripe-drops",
    name: "CalmTummy Organic Chamomile & Fennel Gas Drops",
    brand: "NurtureLab",
    category: "health-otc-care",
    subcategory: "Baby-Safe Remedies",
    stages: ["newborn", "infant-3-12m"],
    badge: "OTC Relief",
    rating: 4.7,
    reviewCount: 154,
    shortDescription:
      "Alcohol-free, dye-free organic fennel, ginger, and chamomile liquid drops to ease evening colic, hiccups, and gas discomfort.",
    description:
      "Formulated without sodium bicarbonate, artificial sweeteners, or parabens. Includes a precision no-spill dosing syringe with clear weight-and-age markings.",
    highlights: [
      "Organic fennel seed, ginger root & chamomile flower",
      "Zero alcohol, parabens, sucrose, or artificial dyes",
      "Precision calibrated dosing syringe included",
      "No refrigeration required — diaper-bag friendly",
    ],
    inTheBox: ["120 ml Amber Glass Bottle", "Calibrated Dosing Syringe"],
    safetyTags: ["Pediatrician Tested", "Non-Toxic", "Fragrance-Free"],
    isOtcHealth: true,
    otcDisclaimer:
      "OTC Herbal Relief: Suitable for infants 2 weeks and older (≥ 3.2 kg). Follow exact syringe dosage markings; do not exceed 6 servings in 24 hours. Consult a pediatrician if crying persists.",
    ingredientsOrMaterials: [
      "Organic Fennel Seed Extract, Organic Ginger Root Extract, Organic Chamomile Extract",
      "Vegetable Glycerin, Purified Water, Organic Citrus Bioflavonoids",
    ],
    usageAndDosage: [
      "Shake well before each use. Fill included syringe to recommended dose:",
      "2–4 weeks: 2.5 ml | 1–6 months: 5 ml | 6+ months: 10 ml.",
      "Dispense slowly toward the inside of baby's cheek. Discard 6 weeks after opening.",
    ],
    specs: [
      { label: "Age Suitability", value: "2 weeks+" },
      { label: "Volume", value: "120 ml (24–48 servings)" },
    ],
    faqs: [
      {
        question: "Can I mix this into a bottle of breast milk or formula?",
        answer: "Yes, it can be given directly via syringe or mixed into 30 ml of expressed milk or formula.",
      },
    ],
    variants: [
      { id: "daytime-120ml", label: "Daytime Formula (120 ml)", sublabel: "Fennel + Ginger", priceNpr: 1350, priceUsd: 10, stockStatus: "in-stock" },
      { id: "day-night-duo", label: "Day + Nighttime Duo", sublabel: "2 × 120 ml", priceNpr: 2450, priceUsd: 19, stockStatus: "in-stock" },
    ],
    visual: { silhouette: "remedy", bgFrom: "#EBF3F0", bgTo: "#D6E6DF", accent: "#2A6B55", labelTag: "OTC Drops" },
    image: "/images/products/prod-gripe-drops.jpg",
    bundleProductIds: ["prod-anticolic-bottle-set", "prod-infrared-thermometer"],
    createdAt: "2026-10-30",
  },
  {
    id: "prod-zinc-diaper-cream",
    slug: "barrierpure-16-zinc-diaper-rash-paste",
    name: "BarrierPure 16% Non-Nano Zinc Diaper Rash Paste",
    brand: "KindSkin",
    category: "health-otc-care",
    subcategory: "Daily Hygiene",
    stages: ["newborn", "infant-3-12m", "toddler"],
    rating: 4.9,
    reviewCount: 187,
    shortDescription:
      "Fast-acting 16% non-nano zinc oxide barrier ointment with colloidal oatmeal to heal and prevent overnight diaper rash.",
    description:
      "Creates a breathable moisture shield from the very first application. Free from lanolin, talc, petrolatum, and fragrance so even eczema-prone skin calms rapidly.",
    highlights: [
      "16% pharmaceutical-grade non-nano zinc oxide",
      "Soothes redness visibly overnight",
      "Cloth-diaper compatible & fragrance-free",
      "Flip-top one-handed tube for wiggly diaper changes",
    ],
    inTheBox: ["115 g One-Hand Flip Tube"],
    safetyTags: ["Dermatologist Tested", "Fragrance-Free", "Hypoallergenic", "Pediatrician Tested"],
    isOtcHealth: true,
    otcDisclaimer:
      "OTC Skin Protectant: For external use only. Avoid contact with eyes. If rash worsens or does not improve within 7 days, consult your pediatrician.",
    ingredientsOrMaterials: [
      "Active: Non-Nano Zinc Oxide 16%",
      "Inactive: Organic Sunflower Oil, Colloidal Oatmeal, Calendula, Beeswax, Vitamin E",
    ],
    usageAndDosage: [
      "Cleanse and air-dry diaper area thoroughly.",
      "Apply a generous, visible layer at each diaper change, especially before bedtime.",
    ],
    specs: [
      { label: "Active Ingredient", value: "16% Non-Nano Zinc Oxide" },
      { label: "Tube Size", value: "115 g / 4 oz" },
    ],
    faqs: [
      {
        question: "Is this safe for newborns in the first week?",
        answer: "Yes, dermatologist-tested for newborn skin from day one.",
      },
    ],
    variants: [
      { id: "115g-tube", label: "115 g Tube", sublabel: "Single", priceNpr: 1250, priceUsd: 9.5, stockStatus: "in-stock" },
      { id: "twin-pack", label: "Nursery + Bag Duo", sublabel: "2 × 115 g", priceNpr: 2300, priceUsd: 17.5, stockStatus: "in-stock" },
    ],
    visual: { silhouette: "hygiene", bgFrom: "#EAF1F5", bgTo: "#D8E4EC", accent: "#2F5E7A", labelTag: "Zinc 16%" },
    image: "/images/products/prod-zinc-diaper-cream.jpg",
    bundleProductIds: ["prod-saline-nasal-mist", "prod-organic-kimono"],
    createdAt: "2026-10-31",
  },

  // =========================================================
  // 6. EARLY LEARNING & TOYS (4 products)
  // =========================================================
  {
    id: "prod-contrast-cards",
    slug: "montekid-high-contrast-visual-sensory-kit",
    name: "MonteKid High-Contrast Visual & Sensory Play Kit",
    brand: "MonteKid",
    category: "early-learning-toys",
    subcategory: "Sensory Toys",
    stages: ["newborn", "infant-3-12m"],
    badge: "0–6m Development",
    rating: 4.9,
    reviewCount: 168,
    shortDescription:
      "Montessori black-and-white visual stimulation cards, soft crinkle book, and beechwood bell rattle for tummy-time focus.",
    description:
      "Newborns see high-contrast patterns first. This curated box supports optic nerve development, visual tracking, and neck strength during daily tummy time.",
    highlights: [
      "24 matte anti-glare thick board cards (0–3m & 3–6m)",
      "Organic cotton crinkle cloth book with baby-safe mirror",
      "Unfinished FSC beechwood grasping rattle",
      "Includes pediatrician tummy-time milestone guide",
    ],
    inTheBox: [
      "24 High-Contrast Cards",
      "Standing Card Holder",
      "Crinkle Mirror Book",
      "Beechwood Grasp Rattle",
    ],
    safetyTags: ["Non-Toxic", "Organic Cotton", "BPA-Free"],
    ingredientsOrMaterials: [
      "FSC-certified recycled thick cardboard with soy-based matte inks",
      "Untreated European beechwood & 100% organic cotton fabric",
    ],
    usageAndDosage: [
      "Hold cards 20–30 cm from baby's eyes during awake tummy time for 3–5 minutes.",
      "Wipe cards and wood with a slightly damp cloth; do not soak wood.",
    ],
    specs: [
      { label: "Age Range", value: "0–6 months" },
      { label: "Safety Standard", value: "EN71 & ASTM F963 certified" },
    ],
    faqs: [
      {
        question: "Are the inks safe if my baby mouths the cards?",
        answer: "Yes, printed with non-toxic vegetable/soy inks and water-based matte sealing.",
      },
    ],
    variants: [
      { id: "0-6m-box", label: "0–6m Complete Box", sublabel: "4 Play Tools", priceNpr: 2450, priceUsd: 19, stockStatus: "in-stock" },
      { id: "cards-only", label: "24-Card Deck Only", sublabel: "With Wooden Stand", priceNpr: 1150, priceUsd: 9, stockStatus: "in-stock" },
    ],
    visual: { silhouette: "toy", bgFrom: "#F0ECF5", bgTo: "#E0D8EB", accent: "#524178", labelTag: "Montessori" },
    image: "/images/products/prod-contrast-cards.jpg",
    bundleProductIds: ["prod-board-books", "prod-muslin-swaddle"],
    featured: true,
    createdAt: "2026-11-01",
  },
  {
    id: "prod-silicone-teether",
    slug: "gummycalm-sensory-silicone-teether-rattle",
    name: "GummyCalm Multi-Texture Silicone Teether & Grasp Ball",
    brand: "MonteKid",
    category: "early-learning-toys",
    subcategory: "Sensory Toys",
    stages: ["infant-3-12m", "toddler"],
    rating: 4.8,
    reviewCount: 129,
    shortDescription:
      "Freezer-safe platinum silicone teething ring with 4 gum-massaging textures and easy-hold ergonomic loops for tiny hands.",
    description:
      "Reaches front incisors and back molars safely with an anti-gag flared shape. Lightweight enough for 3-month-old hands to grip independently.",
    highlights: [
      "4 distinct textured zones massage sore gums",
      "Anti-choke flared stem prevents deep gagging",
      "Freezer-safe for extra cooling relief",
      "Boil, steam, or dishwasher sterilizable",
    ],
    inTheBox: ["1 Multi-Texture Teether", "1 Sensory Grasp Ball", "Dust-Free Travel Case"],
    safetyTags: ["BPA-Free", "Non-Toxic", "Pediatrician Tested"],
    ingredientsOrMaterials: ["100% Food-Grade Platinum Silicone (LFGB certified)"],
    usageAndDosage: [
      "Chill in refrigerator (or freezer for 10 mins) before handing to baby.",
      "Sterilize in boiling water for 3 minutes before first use.",
    ],
    specs: [
      { label: "Age Range", value: "3–18 months" },
      { label: "Dimensions", value: "10.5 × 9.5 cm" },
    ],
    faqs: [
      {
        question: "Does it attract lint?",
        answer: "Treated with an anti-static matte finish that repels dust and rinses clean under tap water.",
      },
    ],
    variants: [
      { id: "sage-duo", label: "Sage & Sand Duo", sublabel: "3m+", priceNpr: 1250, priceUsd: 9.5, stockStatus: "in-stock", swatchHex: "#9BB0A3" },
      { id: "blush-duo", label: "Blush & Cream Duo", sublabel: "3m+", priceNpr: 1250, priceUsd: 9.5, stockStatus: "in-stock", swatchHex: "#DFB8B4" },
    ],
    visual: { silhouette: "toy", bgFrom: "#F2EEF6", bgTo: "#E3DAE9", accent: "#6B507A", labelTag: "Teether" },
    image: "/images/products/prod-silicone-teether.jpg",
    bundleProductIds: ["prod-contrast-cards", "prod-silicone-weaning-set"],
    createdAt: "2026-11-02",
  },
  {
    id: "prod-board-books",
    slug: "firstwords-indestructible-board-book-library",
    name: "FirstWords Bilingual Touch-and-Feel Board Book Set (4 Books)",
    brand: "StorySprout",
    category: "early-learning-toys",
    subcategory: "Board Books",
    stages: ["infant-3-12m", "toddler"],
    badge: "Speech Builder",
    rating: 4.9,
    reviewCount: 143,
    shortDescription:
      "Chunky chew-resistant board books featuring real-world photography, tactile patches, and gentle bedtime rhythm.",
    description:
      "Designed with early speech therapists. Rounded corners and thick 3 mm pages make independent page-turning easy for 6–36 month hands.",
    highlights: [
      "4 titles: Everyday Animals, Gentle Faces, Colors in Nature, Goodnight Moonrise",
      "Real photography + soft felt & corduroy sensory patches",
      "Extra-thick rounded pages resist tearing & chewing",
      "Supports early vocabulary and joint-attention skills",
    ],
    inTheBox: ["4 Hardcover Board Books in Keepsake Slipcase"],
    safetyTags: ["Non-Toxic", "Pediatrician Tested"],
    ingredientsOrMaterials: ["FSC-certified 3 mm greyboard, soy-based inks, baby-safe textile patches"],
    usageAndDosage: ["Read aloud for 10 minutes daily, pointing to textures and naming objects slowly."],
    specs: [
      { label: "Age Range", value: "6 months – 3 years" },
      { label: "Pages", value: "16 chunky pages per book" },
    ],
    faqs: [
      {
        question: "Can the pages be wiped clean?",
        answer: "Yes, water-resistant matte lamination wipes clean from drool and sticky fingers.",
      },
    ],
    variants: [
      { id: "4-book-box", label: "4-Book Gift Slipcase", sublabel: "6m–3y", priceNpr: 1950, priceUsd: 15, stockStatus: "in-stock" },
      { id: "2-book-starter", label: "2-Book Starter Pair", sublabel: "Animals & Faces", priceNpr: 1050, priceUsd: 8, stockStatus: "in-stock" },
    ],
    visual: { silhouette: "book", bgFrom: "#F0EDF7", bgTo: "#DFD7EE", accent: "#4A3A75", labelTag: "Board Books" },
    image: "/images/products/prod-board-books.jpg",
    bundleProductIds: ["prod-wooden-stacker", "prod-contrast-cards"],
    createdAt: "2026-11-03",
  },
  {
    id: "prod-wooden-stacker",
    slug: "montekid-beechwood-rainbow-ring-stacker",
    name: "MonteKid Beechwood Stacking Rings & Shape Sorter",
    brand: "MonteKid",
    category: "early-learning-toys",
    subcategory: "Developmental Gear",
    stages: ["infant-3-12m", "toddler"],
    rating: 4.8,
    reviewCount: 112,
    shortDescription:
      "Hand-sanded beechwood sorting & stacking set painted with saliva-safe water-based earth pigments for fine-motor mastery.",
    description:
      "Builds hand-eye coordination, size sequencing, and problem-solving without flashing lights or battery noise. Smooth rounded dowels ensure safe play.",
    highlights: [
      "Collapsible spring-safe center dowel prevents poking",
      "6 graduated rings + 4 geometric sorting blocks",
      "Non-toxic water-based matte paints (EN71-3 certified)",
      "Heirloom-grade solid European beechwood",
    ],
    inTheBox: ["Beechwood Base + 6 Rings", "4 Geometric Blocks", "Cotton Drawstring Storage Bag"],
    safetyTags: ["Non-Toxic", "BPA-Free"],
    ingredientsOrMaterials: ["100% FSC Solid Beechwood, Water-Based Non-Toxic Pigments, Organic Cotton Bag"],
    usageAndDosage: [
      "Start with ring removal (8–10m), then stacking (12m+) and color/shape sorting (18m+).",
      "Wipe with a damp cloth; avoid soaking or dishwasher.",
    ],
    specs: [
      { label: "Age Range", value: "9 months – 3 years" },
      { label: "Height", value: "18 cm assembled" },
    ],
    faqs: [
      {
        question: "Are any pieces small enough to be a choking hazard?",
        answer: "No—every ring and block exceeds ASTM choking-cylinder safety thresholds.",
      },
    ],
    variants: [
      { id: "earth-tones", label: "Earth Palette", sublabel: "10-Piece Set", priceNpr: 2250, priceUsd: 17, stockStatus: "in-stock", swatchHex: "#C78D6D" },
      { id: "natural-wood", label: "Natural Raw Wood", sublabel: "10-Piece Set", priceNpr: 2150, priceUsd: 16, stockStatus: "in-stock", swatchHex: "#D8BE9B" },
    ],
    visual: { silhouette: "toy", bgFrom: "#F4F0E8", bgTo: "#E6DDCE", accent: "#8C6239", labelTag: "9m–3y Wood" },
    image: "/images/products/prod-wooden-stacker.jpg",
    bundleProductIds: ["prod-board-books", "prod-toddler-set"],
    createdAt: "2026-11-04",
  },
];

