export type Retailer = {
  name: string;
  price: number;
  url: string;
  inStock: boolean;
  lastChecked: string; // ISO date — manual now, API-populated later
};

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: CategoryId;
  badge: string;
  rating: number;
  reviewCount: number;
  description: string;
  highlights: string[];
  image: string; // emoji for now, swap for real images later
  retailers: Retailer[];
  ageRange?: string;
  whyWeLoveIt: string;
};

export type CategoryId = "strollers" | "feeding" | "nursery" | "self-care";

export type Category = {
  id: CategoryId;
  name: string;
  emoji: string;
  color: string;
  description: string;
};

export const categories: Category[] = [
  {
    id: "strollers",
    name: "Strollers & Car Seats",
    emoji: "🚼",
    color: "bg-primary-light",
    description: "Safe rides from day one. Every pick meets or exceeds federal safety standards.",
  },
  {
    id: "feeding",
    name: "Feeding & Nursing",
    emoji: "🍼",
    color: "bg-accent-light",
    description: "Whether breast or bottle, these products make feeding time easier.",
  },
  {
    id: "nursery",
    name: "Nursery Essentials",
    emoji: "🛏️",
    color: "bg-lavender-light",
    description: "Create a safe, soothing space for your little one to sleep and grow.",
  },
  {
    id: "self-care",
    name: "Mom Self-Care",
    emoji: "💆",
    color: "bg-sage-light",
    description: "You can't pour from an empty cup. These picks help you recover and recharge.",
  },
];

export const products: Product[] = [
  // ─── Strollers & Car Seats ─────────────────────────────────
  {
    id: "uppababy-vista-v3",
    name: "UPPAbaby Vista V3",
    brand: "UPPAbaby",
    category: "strollers",
    badge: "Editor's Pick",
    rating: 4.9,
    reviewCount: 3842,
    description:
      "The gold standard of full-size strollers. Comes with bassinet, toddler seat, and expands to hold up to 3 children with accessories.",
    highlights: [
      "Bassinet included (approved for overnight sleep)",
      "Expands to double or triple configuration",
      "All-wheel suspension for smooth rides",
      "UPF 50+ extendable sunshade",
    ],
    image: "🚼",
    ageRange: "Birth – 50 lbs",
    whyWeLoveIt:
      "It grows with your family. One stroller that works from newborn through toddlerhood, even with multiples.",
    retailers: [
      { name: "Amazon", price: 1099.99, url: "https://www.amazon.com/dp/B0C5EXAMPLE", inStock: true, lastChecked: "2026-04-08" },
      { name: "Target", price: 1099.99, url: "https://www.target.com/p/uppababy-vista-v3", inStock: true, lastChecked: "2026-04-08" },
      { name: "Buy Buy Baby", price: 1099.99, url: "https://www.buybuybaby.com/product/uppababy-vista-v3", inStock: true, lastChecked: "2026-04-08" },
      { name: "Nordstrom", price: 1099.99, url: "https://www.nordstrom.com/s/uppababy-vista-v3", inStock: true, lastChecked: "2026-04-08" },
    ],
  },
  {
    id: "nuna-pipa-rx",
    name: "Nuna PIPA RX Infant Car Seat",
    brand: "Nuna",
    category: "strollers",
    badge: "Safest Pick",
    rating: 4.8,
    reviewCount: 2156,
    description:
      "Ultra-lightweight infant car seat with True Lock base for foolproof installation. Exceeds federal safety standards.",
    highlights: [
      "Only 7.9 lbs — lightest in its class",
      "True Lock base with load leg",
      "Merino wool + Tencel fabric insert",
      "Side-impact protection wings",
    ],
    image: "🪑",
    ageRange: "4 – 35 lbs",
    whyWeLoveIt:
      "The easiest car seat to install correctly. The True Lock base literally clicks green when it's safe.",
    retailers: [
      { name: "Amazon", price: 449.95, url: "https://www.amazon.com/dp/B0C5EXAMPLE2", inStock: true, lastChecked: "2026-04-08" },
      { name: "Nordstrom", price: 449.95, url: "https://www.nordstrom.com/s/nuna-pipa-rx", inStock: true, lastChecked: "2026-04-08" },
      { name: "Buy Buy Baby", price: 449.95, url: "https://www.buybuybaby.com/product/nuna-pipa-rx", inStock: true, lastChecked: "2026-04-08" },
      { name: "Pottery Barn Kids", price: 449.95, url: "https://www.potterybarnkids.com/products/nuna-pipa-rx", inStock: false, lastChecked: "2026-04-07" },
    ],
  },
  {
    id: "babyzen-yoyo2",
    name: "Babyzen YOYO2",
    brand: "Babyzen",
    category: "strollers",
    badge: "Best for Travel",
    rating: 4.7,
    reviewCount: 4210,
    description:
      "Compact fold that fits in an airplane overhead bin. One-hand fold, featherlight at 13.6 lbs.",
    highlights: [
      "Fits in overhead airplane bin",
      "One-hand fold in seconds",
      "Only 13.6 lbs",
      "Newborn pack available separately",
    ],
    image: "✈️",
    ageRange: "6 mo – 48.5 lbs",
    whyWeLoveIt:
      "If you travel even once a year, this stroller pays for itself in convenience. Gate-checking is a thing of the past.",
    retailers: [
      { name: "Amazon", price: 549.00, url: "https://www.amazon.com/dp/B0C5EXAMPLE3", inStock: true, lastChecked: "2026-04-08" },
      { name: "Nordstrom", price: 549.00, url: "https://www.nordstrom.com/s/babyzen-yoyo2", inStock: true, lastChecked: "2026-04-08" },
      { name: "Target", price: 549.00, url: "https://www.target.com/p/babyzen-yoyo2", inStock: false, lastChecked: "2026-04-07" },
      { name: "Bloomingdale's", price: 549.00, url: "https://www.bloomingdales.com/shop/product/babyzen-yoyo2", inStock: true, lastChecked: "2026-04-08" },
    ],
  },
  {
    id: "chicco-keyfit-35",
    name: "Chicco KeyFit 35 Infant Car Seat",
    brand: "Chicco",
    category: "strollers",
    badge: "Best Value",
    rating: 4.6,
    reviewCount: 5834,
    description:
      "Easy-install infant car seat with bubble level indicators and spring-loaded leveling foot. Excellent safety at a great price.",
    highlights: [
      "Bubble-level indicators for correct angle",
      "Spring-loaded leveling foot",
      "Removable newborn insert",
      "Compatible with most Chicco strollers",
    ],
    image: "💺",
    ageRange: "4 – 35 lbs",
    whyWeLoveIt:
      "Proof you don't need to spend $500 for top safety ratings. Easiest base install at any price point.",
    retailers: [
      { name: "Amazon", price: 249.99, url: "https://www.amazon.com/dp/B0C5EXAMPLE4", inStock: true, lastChecked: "2026-04-08" },
      { name: "Target", price: 249.99, url: "https://www.target.com/p/chicco-keyfit-35", inStock: true, lastChecked: "2026-04-08" },
      { name: "Walmart", price: 239.99, url: "https://www.walmart.com/ip/chicco-keyfit-35", inStock: true, lastChecked: "2026-04-08" },
      { name: "Buy Buy Baby", price: 249.99, url: "https://www.buybuybaby.com/product/chicco-keyfit-35", inStock: true, lastChecked: "2026-04-08" },
    ],
  },

  // ─── Feeding & Nursing ─────────────────────────────────────
  {
    id: "elvie-stride",
    name: "Elvie Stride Breast Pump",
    brand: "Elvie",
    category: "feeding",
    badge: "Best Wearable",
    rating: 4.7,
    reviewCount: 2987,
    description:
      "Hands-free, hospital-grade wearable breast pump. Fits inside your bra so you can pump while doing literally anything.",
    highlights: [
      "Hospital-grade suction in a wearable form",
      "App-controlled with session tracking",
      "21mm and 24mm shields included",
      "Up to 2.5 hours per charge",
    ],
    image: "🤱",
    whyWeLoveIt:
      "Freedom to pump anywhere — at your desk, on a walk, during a meeting. Game-changer for working moms.",
    retailers: [
      { name: "Amazon", price: 299.00, url: "https://www.amazon.com/dp/B0C5EXAMPLE5", inStock: true, lastChecked: "2026-04-08" },
      { name: "Target", price: 299.99, url: "https://www.target.com/p/elvie-stride", inStock: true, lastChecked: "2026-04-08" },
      { name: "Walmart", price: 279.00, url: "https://www.walmart.com/ip/elvie-stride", inStock: true, lastChecked: "2026-04-07" },
      { name: "Buy Buy Baby", price: 299.00, url: "https://www.buybuybaby.com/product/elvie-stride", inStock: true, lastChecked: "2026-04-08" },
    ],
  },
  {
    id: "dr-browns-anti-colic",
    name: "Dr. Brown's Anti-Colic Options+ Bottles",
    brand: "Dr. Brown's",
    category: "feeding",
    badge: "Best Bottles",
    rating: 4.8,
    reviewCount: 12450,
    description:
      "Clinically proven to reduce colic, gas, and spit-up. Internal vent system preserves vitamins in breast milk and formula.",
    highlights: [
      "Clinically proven to reduce colic",
      "Internal vent system reduces air intake",
      "Preserves nutrients in milk/formula",
      "Dishwasher safe, wide-neck design",
    ],
    image: "🍼",
    whyWeLoveIt:
      "The most recommended bottle by pediatricians for a reason. If your baby has gas issues, start here.",
    retailers: [
      { name: "Amazon", price: 24.49, url: "https://www.amazon.com/dp/B0C5EXAMPLE6", inStock: true, lastChecked: "2026-04-08" },
      { name: "Target", price: 27.99, url: "https://www.target.com/p/dr-browns-options-bottles", inStock: true, lastChecked: "2026-04-08" },
      { name: "Walmart", price: 22.98, url: "https://www.walmart.com/ip/dr-browns-options-bottles", inStock: true, lastChecked: "2026-04-08" },
      { name: "Buy Buy Baby", price: 27.99, url: "https://www.buybuybaby.com/product/dr-browns-bottles", inStock: true, lastChecked: "2026-04-08" },
    ],
  },
  {
    id: "boppy-nursing-pillow",
    name: "Boppy Original Nursing Pillow",
    brand: "Boppy",
    category: "feeding",
    badge: "Most Popular",
    rating: 4.7,
    reviewCount: 18230,
    description:
      "Ergonomic support for breastfeeding, bottle feeding, propping, and tummy time. Machine-washable slipcover.",
    highlights: [
      "Award-winning ergonomic design",
      "Machine-washable slipcover",
      "Multi-use: feeding, tummy time, sitting",
      "Firm fiber fill that bounces back",
    ],
    image: "🛋️",
    whyWeLoveIt:
      "There's a reason every baby registry has one. Saves your arms, back, and neck during those marathon feeding sessions.",
    retailers: [
      { name: "Amazon", price: 34.99, url: "https://www.amazon.com/dp/B0C5EXAMPLE7", inStock: true, lastChecked: "2026-04-08" },
      { name: "Target", price: 34.99, url: "https://www.target.com/p/boppy-original-nursing-pillow", inStock: true, lastChecked: "2026-04-08" },
      { name: "Walmart", price: 32.99, url: "https://www.walmart.com/ip/boppy-original-pillow", inStock: true, lastChecked: "2026-04-08" },
      { name: "Buy Buy Baby", price: 34.99, url: "https://www.buybuybaby.com/product/boppy-original", inStock: true, lastChecked: "2026-04-08" },
    ],
  },
  {
    id: "baby-brezza-formula-pro",
    name: "Baby Brezza Formula Pro Advanced",
    brand: "Baby Brezza",
    category: "feeding",
    badge: "Time Saver",
    rating: 4.5,
    reviewCount: 6743,
    description:
      "Automatically mixes formula to the perfect consistency and temperature in seconds. Like a Keurig for baby bottles.",
    highlights: [
      "Makes a warm bottle in under 20 seconds",
      "Adjustable temperature settings",
      "Works with virtually all formula brands",
      "BPA-free water tank",
    ],
    image: "☕",
    whyWeLoveIt:
      "At 3 AM when you're half asleep, this machine is a lifesaver. Perfect bottles every single time.",
    retailers: [
      { name: "Amazon", price: 224.99, url: "https://www.amazon.com/dp/B0C5EXAMPLE8", inStock: true, lastChecked: "2026-04-08" },
      { name: "Target", price: 224.99, url: "https://www.target.com/p/baby-brezza-formula-pro", inStock: true, lastChecked: "2026-04-08" },
      { name: "Walmart", price: 209.99, url: "https://www.walmart.com/ip/baby-brezza-formula-pro", inStock: true, lastChecked: "2026-04-07" },
      { name: "Buy Buy Baby", price: 224.99, url: "https://www.buybuybaby.com/product/baby-brezza-formula-pro", inStock: false, lastChecked: "2026-04-06" },
    ],
  },

  // ─── Nursery Essentials ────────────────────────────────────
  {
    id: "hatch-rest-plus",
    name: "Hatch Rest+ 2nd Gen",
    brand: "Hatch",
    category: "nursery",
    badge: "Best Sound Machine",
    rating: 4.8,
    reviewCount: 9120,
    description:
      "Smart sound machine, night light, and OK-to-wake alert in one device. App-controlled with custom programs.",
    highlights: [
      "Sound machine + night light + OK-to-wake",
      "App-controlled schedules and routines",
      "Grows from infant to big kid",
      "Wi-Fi enabled with clock display",
    ],
    image: "🌙",
    whyWeLoveIt:
      "The only nursery gadget you'll use every single night for years. The OK-to-wake feature alone is worth it for toddler parents.",
    retailers: [
      { name: "Amazon", price: 69.99, url: "https://www.amazon.com/dp/B0C5EXAMPLE9", inStock: true, lastChecked: "2026-04-08" },
      { name: "Target", price: 69.99, url: "https://www.target.com/p/hatch-rest-plus", inStock: true, lastChecked: "2026-04-08" },
      { name: "Walmart", price: 64.99, url: "https://www.walmart.com/ip/hatch-rest-plus", inStock: true, lastChecked: "2026-04-08" },
      { name: "Buy Buy Baby", price: 69.99, url: "https://www.buybuybaby.com/product/hatch-rest-plus", inStock: true, lastChecked: "2026-04-08" },
    ],
  },
  {
    id: "newton-crib-mattress",
    name: "Newton Baby Crib Mattress",
    brand: "Newton Baby",
    category: "nursery",
    badge: "Safest Mattress",
    rating: 4.9,
    reviewCount: 4567,
    description:
      "100% breathable crib mattress — baby can literally breathe through it. Washable core, Greenguard Gold certified.",
    highlights: [
      "100% breathable Wovenaire core",
      "Fully washable (core and cover)",
      "Greenguard Gold certified",
      "90% air, 10% food-grade polymer",
    ],
    image: "🛏️",
    ageRange: "Birth – Toddler",
    whyWeLoveIt:
      "Peace of mind in mattress form. Knowing your baby can breathe even face-down lets you actually sleep at night.",
    retailers: [
      { name: "Amazon", price: 299.99, url: "https://www.amazon.com/dp/B0C5EXAMPLE10", inStock: true, lastChecked: "2026-04-08" },
      { name: "Newton Baby", price: 279.99, url: "https://www.newtonbaby.com/products/crib-mattress", inStock: true, lastChecked: "2026-04-08" },
      { name: "Target", price: 299.99, url: "https://www.target.com/p/newton-baby-crib-mattress", inStock: true, lastChecked: "2026-04-08" },
      { name: "Pottery Barn Kids", price: 299.99, url: "https://www.potterybarnkids.com/products/newton-mattress", inStock: true, lastChecked: "2026-04-08" },
    ],
  },
  {
    id: "keekaroo-peanut-changer",
    name: "Keekaroo Peanut Changer",
    brand: "Keekaroo",
    category: "nursery",
    badge: "Easiest to Clean",
    rating: 4.8,
    reviewCount: 7892,
    description:
      "Wipeable, seamless changing pad that never needs a cover. Solid surface cleans in seconds. Built to last through multiple kids.",
    highlights: [
      "No cover needed — just wipe clean",
      "Seamless, non-toxic TPU surface",
      "Safety strap included",
      "Fits standard changing tables",
    ],
    image: "👶",
    whyWeLoveIt:
      "You'll change 3,000+ diapers in the first year. Not needing to wash a cover after blowouts is priceless.",
    retailers: [
      { name: "Amazon", price: 174.99, url: "https://www.amazon.com/dp/B0C5EXAMPLE11", inStock: true, lastChecked: "2026-04-08" },
      { name: "Target", price: 179.99, url: "https://www.target.com/p/keekaroo-peanut-changer", inStock: true, lastChecked: "2026-04-08" },
      { name: "Walmart", price: 169.99, url: "https://www.walmart.com/ip/keekaroo-peanut-changer", inStock: true, lastChecked: "2026-04-08" },
      { name: "Buy Buy Baby", price: 174.99, url: "https://www.buybuybaby.com/product/keekaroo-peanut", inStock: true, lastChecked: "2026-04-08" },
    ],
  },
  {
    id: "nanit-pro-camera",
    name: "Nanit Pro Smart Baby Monitor",
    brand: "Nanit",
    category: "nursery",
    badge: "Smartest Monitor",
    rating: 4.6,
    reviewCount: 5430,
    description:
      "HD baby monitor with real-time sleep tracking, breathing wear compatibility, and personalized sleep tips from pediatric experts.",
    highlights: [
      "1080p HD with night vision",
      "Real-time sleep and breathing tracking",
      "Personalized sleep coaching tips",
      "Two-way audio, temp & humidity sensors",
    ],
    image: "📹",
    whyWeLoveIt:
      "More than a camera — it's a sleep consultant in your nursery. The sleep data actually helps you improve routines.",
    retailers: [
      { name: "Amazon", price: 299.99, url: "https://www.amazon.com/dp/B0C5EXAMPLE12", inStock: true, lastChecked: "2026-04-08" },
      { name: "Target", price: 299.99, url: "https://www.target.com/p/nanit-pro-monitor", inStock: true, lastChecked: "2026-04-08" },
      { name: "Best Buy", price: 279.99, url: "https://www.bestbuy.com/site/nanit-pro", inStock: true, lastChecked: "2026-04-08" },
      { name: "Nanit", price: 299.99, url: "https://www.nanit.com/products/nanit-pro", inStock: true, lastChecked: "2026-04-08" },
    ],
  },

  // ─── Mom Self-Care ─────────────────────────────────────────
  {
    id: "frida-mom-postpartum-kit",
    name: "Frida Mom Hospital Packing Kit",
    brand: "Frida Mom",
    category: "self-care",
    badge: "Must Have",
    rating: 4.9,
    reviewCount: 8234,
    description:
      "Everything you need for postpartum recovery: peri bottle, cooling pad liners, disposable underwear, and nursing pads.",
    highlights: [
      "Upside-down peri bottle (game changer)",
      "Instant ice maxi pads",
      "Disposable postpartum underwear",
      "Perineal healing foam",
    ],
    image: "🎒",
    whyWeLoveIt:
      "The stuff hospitals don't tell you to pack. Every mom who's used this kit says 'I wish I'd known about this sooner.'",
    retailers: [
      { name: "Amazon", price: 49.99, url: "https://www.amazon.com/dp/B0C5EXAMPLE13", inStock: true, lastChecked: "2026-04-08" },
      { name: "Target", price: 49.99, url: "https://www.target.com/p/frida-mom-hospital-kit", inStock: true, lastChecked: "2026-04-08" },
      { name: "Walmart", price: 46.98, url: "https://www.walmart.com/ip/frida-mom-hospital-kit", inStock: true, lastChecked: "2026-04-08" },
      { name: "Buy Buy Baby", price: 49.99, url: "https://www.buybuybaby.com/product/frida-mom-kit", inStock: true, lastChecked: "2026-04-08" },
    ],
  },
  {
    id: "kindred-bravely-pjs",
    name: "Kindred Bravely Davy Nursing PJs",
    brand: "Kindred Bravely",
    category: "self-care",
    badge: "Comfiest",
    rating: 4.8,
    reviewCount: 3456,
    description:
      "Ultra-soft bamboo pajamas with easy pull-aside nursing access. Stretchy enough for pregnancy through postpartum.",
    highlights: [
      "Bamboo viscose — incredibly soft",
      "Pull-aside nursing access",
      "Works during pregnancy and after",
      "Machine washable, holds up well",
    ],
    image: "👚",
    whyWeLoveIt:
      "You'll live in these. Soft enough to sleep in, cute enough to answer the door in. The nursing access actually works one-handed.",
    retailers: [
      { name: "Amazon", price: 44.99, url: "https://www.amazon.com/dp/B0C5EXAMPLE14", inStock: true, lastChecked: "2026-04-08" },
      { name: "Kindred Bravely", price: 39.99, url: "https://www.kindredbravely.com/products/davy-nursing-pjs", inStock: true, lastChecked: "2026-04-08" },
      { name: "Target", price: 44.99, url: "https://www.target.com/p/kindred-bravely-davy-pjs", inStock: true, lastChecked: "2026-04-07" },
    ],
  },
  {
    id: "earth-mama-body-butter",
    name: "Earth Mama Belly Butter",
    brand: "Earth Mama",
    category: "self-care",
    badge: "Best Natural",
    rating: 4.7,
    reviewCount: 6120,
    description:
      "Organic belly butter that moisturizes and soothes stretching skin. No artificial fragrance, dermatologist tested.",
    highlights: [
      "USDA certified organic ingredients",
      "No artificial fragrance or dyes",
      "Dermatologist and clinically tested",
      "Also great for dry skin anywhere",
    ],
    image: "🧴",
    whyWeLoveIt:
      "One of the few belly butters that's actually certified organic. Smells subtle and natural, not like a perfume counter.",
    retailers: [
      { name: "Amazon", price: 17.99, url: "https://www.amazon.com/dp/B0C5EXAMPLE15", inStock: true, lastChecked: "2026-04-08" },
      { name: "Target", price: 18.49, url: "https://www.target.com/p/earth-mama-belly-butter", inStock: true, lastChecked: "2026-04-08" },
      { name: "Walmart", price: 15.98, url: "https://www.walmart.com/ip/earth-mama-belly-butter", inStock: true, lastChecked: "2026-04-08" },
      { name: "Earth Mama", price: 17.99, url: "https://www.earthmamaorganics.com/products/belly-butter", inStock: true, lastChecked: "2026-04-08" },
    ],
  },
  {
    id: "theragun-mini",
    name: "Theragun Mini 2.0",
    brand: "Therabody",
    category: "self-care",
    badge: "Pain Relief",
    rating: 4.6,
    reviewCount: 11200,
    description:
      "Portable percussive massage gun for sore muscles. Compact enough for a diaper bag, powerful enough for real relief.",
    highlights: [
      "3 speed settings up to 2400 PPM",
      "Weighs only 1.35 lbs",
      "150-minute battery life",
      "QuietForce Technology",
    ],
    image: "💆",
    whyWeLoveIt:
      "Back pain, neck pain, shoulder tension from nursing — this tiny device handles all of it. Great for postpartum recovery too.",
    retailers: [
      { name: "Amazon", price: 199.00, url: "https://www.amazon.com/dp/B0C5EXAMPLE16", inStock: true, lastChecked: "2026-04-08" },
      { name: "Target", price: 199.00, url: "https://www.target.com/p/theragun-mini", inStock: true, lastChecked: "2026-04-08" },
      { name: "Best Buy", price: 179.00, url: "https://www.bestbuy.com/site/theragun-mini", inStock: true, lastChecked: "2026-04-08" },
      { name: "Therabody", price: 199.00, url: "https://www.therabody.com/theragun-mini", inStock: true, lastChecked: "2026-04-08" },
    ],
  },
];

// ─── Helper functions ────────────────────────────────────────

export function getProductsByCategory(categoryId: CategoryId): Product[] {
  return products.filter((p) => p.category === categoryId);
}

export function getBestPrice(product: Product): Retailer {
  const inStock = product.retailers.filter((r) => r.inStock);
  if (inStock.length === 0) return product.retailers[0];
  return inStock.reduce((best, r) => (r.price < best.price ? r : best));
}

export function getPriceSavings(product: Product): number {
  const inStock = product.retailers.filter((r) => r.inStock);
  if (inStock.length < 2) return 0;
  const prices = inStock.map((r) => r.price);
  return Math.max(...prices) - Math.min(...prices);
}

export function getFeaturedProducts(): Product[] {
  // Return one "Editor's Pick" or top-rated from each category
  return categories.map((cat) => {
    const catProducts = getProductsByCategory(cat.id);
    return (
      catProducts.find((p) => p.badge === "Editor's Pick") ||
      catProducts.sort((a, b) => b.rating - a.rating)[0]
    );
  });
}
