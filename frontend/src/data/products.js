// Dummy product data for ZaraBeauty store

const seedProducts = [
  // ── Skincare ──
  {
    id: 1,
    name: "Rose Glow Hydrating Serum",
    brand: "ZaraBeauty",
    category: "skincare",
    subCategory: "serums",
    price: 42,
    originalPrice: 58,
    rating: 4.8,
    reviews: 312,
    stock: 25,
    tags: ["bestseller", "new"],
    description:
      "A lightweight, fast-absorbing serum packed with Bulgarian rose extract and hyaluronic acid. Instantly plumps skin, reduces fine lines, and imparts a natural glow. Suitable for all skin types.",
    ingredients: "Aqua, Rose Hip Extract, Hyaluronic Acid, Niacinamide, Glycerin, Vitamin C",
    howToUse: "Apply 3–4 drops to clean skin morning and evening. Gently pat until absorbed.",
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
      "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&q=80",
    ],
  },
  {
    id: 2,
    name: "Velvet Moisturizing Cream",
    brand: "ZaraBeauty",
    category: "skincare",
    subCategory: "moisturizers",
    price: 35,
    originalPrice: 45,
    rating: 4.7,
    reviews: 198,
    stock: 40,
    tags: ["bestseller"],
    description:
      "Rich, velvety cream that delivers 48-hour deep hydration. Infused with shea butter, ceramides, and oat extract to restore the skin barrier and leave skin silky smooth.",
    ingredients: "Shea Butter, Ceramide NP, Oat Extract, Jojoba Oil, Squalane",
    howToUse: "Apply to face and neck after serum. Use morning and evening.",
    images: [
      "https://images.unsplash.com/photo-1617897903246-719242758050?w=800&q=80",
      "https://images.unsplash.com/photo-1615397323628-6ced2fb67246?w=800&q=80",
    ],
  },
  {
    id: 3,
    name: "Vitamin C Brightening Toner",
    brand: "Lumière",
    category: "skincare",
    subCategory: "toners",
    price: 28,
    originalPrice: 28,
    rating: 4.6,
    reviews: 145,
    stock: 60,
    tags: [],
    description:
      "Alcohol-free toner with stabilized Vitamin C, green tea, and witch hazel to even skin tone, minimize pores, and prep skin for better serum absorption.",
    ingredients: "Vitamin C 5%, Green Tea Extract, Witch Hazel, Aloe Vera",
    howToUse: "After cleansing, sweep across face with a cotton pad morning and night.",
    images: [
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&q=80",
    ],
  },
  {
    id: 4,
    name: "Petal Soft Face Wash",
    brand: "ZaraBeauty",
    category: "skincare",
    subCategory: "cleansers",
    price: 18,
    originalPrice: 22,
    rating: 4.5,
    reviews: 267,
    stock: 80,
    tags: [],
    description:
      "Gentle gel cleanser with cherry blossom and salicylic acid that removes impurities without stripping moisture. Leaves skin clean, soft, and refreshed.",
    ingredients: "Cherry Blossom Extract, Salicylic Acid 0.5%, Aloe Vera, Cucumber Extract",
    howToUse: "Wet face, massage a small amount in circular motions, rinse with lukewarm water.",
    images: [
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80",
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80",
    ],
  },
  {
    id: 5,
    name: "24K Gold Eye Cream",
    brand: "ZaraBeauty",
    category: "skincare",
    subCategory: "eye care",
    price: 52,
    originalPrice: 68,
    rating: 4.9,
    reviews: 89,
    stock: 15,
    tags: ["luxury", "new"],
    description:
      "Opulent eye cream infused with 24K gold particles, peptides and caffeine to reduce puffiness, dark circles, and crow's feet for a youthful, radiant look.",
    ingredients: "24K Gold Particles, Caffeine, Retinol, Peptides, Collagen",
    howToUse: "Gently pat around the eye area morning and evening using your ring finger.",
    images: [
      "https://images.unsplash.com/photo-1599305090598-fe179d501227?w=800&q=80",
      "https://images.unsplash.com/photo-1571781565036-d3f759be73e4?w=800&q=80",
    ],
  },
  {
    id: 6,
    name: "SPF 50 Sunscreen Drops",
    brand: "Lumière",
    category: "skincare",
    subCategory: "suncare",
    price: 24,
    originalPrice: 30,
    rating: 4.6,
    reviews: 204,
    stock: 55,
    tags: [],
    description:
      "Ultra-light, invisible sunscreen drops with broad-spectrum SPF 50 protection. Non-greasy formula doubles as a primer. Perfect for daily use under makeup.",
    ingredients: "Zinc Oxide, Titanium Dioxide, Niacinamide, Hyaluronic Acid",
    howToUse: "Apply as last step of skincare routine before makeup. Reapply every 2 hours.",
    images: [
      "https://images.unsplash.com/photo-1526797890073-8676e9b9ac93?w=800&q=80",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80",
    ],
  },

  // ── Haircare ──
  {
    id: 7,
    name: "Argan Oil & Keratin Shampoo",
    brand: "ZaraBeauty",
    category: "haircare",
    subCategory: "shampoo",
    price: 22,
    originalPrice: 28,
    rating: 4.7,
    reviews: 178,
    stock: 50,
    tags: ["bestseller"],
    description:
      "Sulfate-free shampoo enriched with Moroccan argan oil and keratin proteins. Repairs damaged hair, reduces frizz, and enhances natural shine.",
    ingredients: "Argan Oil, Keratin Protein, Panthenol, Biotin",
    howToUse: "Lather on wet hair, massage for 2 minutes, rinse thoroughly.",
    images: [
      "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=800&q=80",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80",
    ],
  },
  {
    id: 8,
    name: "Coconut Silk Hair Mask",
    brand: "ZaraBeauty",
    category: "haircare",
    subCategory: "masks",
    price: 30,
    originalPrice: 38,
    rating: 4.8,
    reviews: 122,
    stock: 30,
    tags: ["new"],
    description:
      "Intensely nourishing hair mask with coconut milk, silk proteins, and castor oil. Restores moisture, adds shine, and reduces breakage in just one use.",
    ingredients: "Coconut Milk, Silk Amino Acids, Castor Oil, Vitamin E",
    howToUse: "Apply to damp hair after shampooing. Leave for 10–15 minutes, rinse well.",
    images: [
      "https://images.unsplash.com/photo-1626015525042-83b6e82811fd?w=800&q=80",
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=800&q=80",
    ],
  },
  {
    id: 9,
    name: "Rose Water Hair Mist",
    brand: "Lumière",
    category: "haircare",
    subCategory: "styling",
    price: 16,
    originalPrice: 20,
    rating: 4.4,
    reviews: 93,
    stock: 70,
    tags: [],
    description:
      "Lightweight hair mist with Bulgarian rose water and vitamin B5 to refresh, detangle, and add a subtle floral scent throughout the day.",
    ingredients: "Rose Water, Panthenol (Vitamin B5), Glycerin, Argan Oil",
    howToUse: "Spritz on damp or dry hair. Comb through. Can be used daily.",
    images: [
      "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&q=80",
      "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=800&q=80",
    ],
  },

  // ── Makeup ──
  {
    id: 10,
    name: "Satin Glow Foundation",
    brand: "ZaraBeauty",
    category: "makeup",
    subCategory: "foundation",
    price: 38,
    originalPrice: 48,
    rating: 4.7,
    reviews: 310,
    stock: 35,
    tags: ["bestseller"],
    description:
      "Medium-to-full coverage foundation with a natural satin finish. Hyaluronic acid formula keeps skin hydrated for 24 hours. Available in 40 shades.",
    ingredients: "Hyaluronic Acid, Niacinamide, SPF 15, Vitamin E",
    howToUse: "Apply with a foundation brush or beauty sponge starting from the center of the face.",
    images: [
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
    ],
  },
  {
    id: 11,
    name: "Cherry Blossom Lip Gloss",
    brand: "ZaraBeauty",
    category: "makeup",
    subCategory: "lips",
    price: 14,
    originalPrice: 14,
    rating: 4.8,
    reviews: 445,
    stock: 90,
    tags: ["bestseller"],
    description:
      "Non-sticky, high-shine lip gloss with cherry blossom extract and vitamin E. Plumps and conditions lips while delivering gorgeous, glossy colour.",
    ingredients: "Cherry Blossom Extract, Vitamin E, Castor Oil, Jojoba Esters",
    howToUse: "Apply directly from the wand. Layer for more intense colour and shine.",
    images: [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&q=80",
      "https://images.unsplash.com/photo-1631730359585-38a4935cbec4?w=800&q=80",
    ],
  },
  {
    id: 12,
    name: "Brow Sculptor Pencil",
    brand: "Lumière",
    category: "makeup",
    subCategory: "brows",
    price: 18,
    originalPrice: 22,
    rating: 4.5,
    reviews: 167,
    stock: 45,
    tags: [],
    description:
      "Ultra-fine micro-pencil for hair-stroke brow definition. Long-wearing, waterproof formula with a blending spoolie. Creates natural-looking, full brows.",
    ingredients: "Carnauba Wax, Mica, Vitamin E",
    howToUse: "Use short, hair-like strokes to fill and define brows. Blend with spoolie end.",
    images: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
    ],
  },

  // ── Fragrance ──
  {
    id: 13,
    name: "Rose Oud Eau de Parfum",
    brand: "ZaraBeauty",
    category: "fragrance",
    subCategory: "perfume",
    price: 78,
    originalPrice: 95,
    rating: 4.9,
    reviews: 201,
    stock: 20,
    tags: ["luxury", "bestseller"],
    description:
      "An opulent blend of Bulgarian rose, amber oud, and white musk. Opens with fresh citrus, heart of rose petals, and a warm woody base. Lasts 12+ hours.",
    ingredients: "Bulgarian Rose Absolute, Oud Extract, White Musk, Bergamot, Sandalwood",
    howToUse: "Spray on pulse points — wrists, neck, and behind ears. Do not rub.",
    images: [
      "https://images.unsplash.com/photo-1541643600914-78b084683702?w=800&q=80",
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80",
    ],
  },
  {
    id: 14,
    name: "Peach & Vanilla Body Mist",
    brand: "ZaraBeauty",
    category: "fragrance",
    subCategory: "body mist",
    price: 20,
    originalPrice: 25,
    rating: 4.6,
    reviews: 133,
    stock: 60,
    tags: [],
    description:
      "Light, refreshing body mist with a sweet summer blend of ripe peach, warm vanilla, and fresh jasmine. Perfect for everyday wear.",
    ingredients: "Peach Extract, Vanilla Absolute, Jasmine, Aqua",
    howToUse: "Spray liberally over body after bathing. Can be layered with matching lotion.",
    images: [
      "https://images.unsplash.com/photo-1547555999-14e818e09e33?w=800&q=80",
      "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=800&q=80",
    ],
  },

  // ── Body Care ──
  {
    id: 15,
    name: "Golden Sugar Body Scrub",
    brand: "ZaraBeauty",
    category: "body",
    subCategory: "scrubs",
    price: 26,
    originalPrice: 32,
    rating: 4.7,
    reviews: 188,
    stock: 42,
    tags: ["new"],
    description:
      "Luxurious body scrub with brown sugar crystals, coconut oil, and 24K gold flakes. Exfoliates dead skin cells, brightens, and leaves skin silky and glowing.",
    ingredients: "Brown Sugar, Coconut Oil, Gold Flakes, Sweet Almond Oil, Rose Hip",
    howToUse: "Massage onto damp skin in circular motions, focus on rough areas, rinse thoroughly.",
    images: [
      "https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=800&q=80",
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80",
    ],
  },
  {
    id: 16,
    name: "Silk Body Butter",
    brand: "Lumière",
    category: "body",
    subCategory: "moisturizers",
    price: 32,
    originalPrice: 40,
    rating: 4.8,
    reviews: 156,
    stock: 30,
    tags: ["bestseller"],
    description:
      "Rich, whipped body butter with shea, mango butter, and silk proteins. Melts on skin contact, absorbs quickly, and provides 24-hour intense moisture.",
    ingredients: "Shea Butter, Mango Butter, Silk Proteins, Avocado Oil, Vitamin E",
    howToUse: "Scoop a small amount and massage over body after bathing. Focus on dry areas.",
    images: [
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80",
    ],
  },
];

const categoryDescriptors = {
  skincare: ['Radiance', 'Barrier', 'Dew', 'Glow', 'Velvet', 'Petal', 'Cloud', 'Crystal', 'Renew', 'Hydra'],
  haircare: ['Silk', 'Nourish', 'Gloss', 'Repair', 'Botanical', 'Velvet', 'Shine', 'Root', 'Bloom', 'Luxe'],
  makeup: ['Satin', 'Velvet', 'Glow', 'Soft', 'Air', 'Luminous', 'Cloud', 'Petal', 'Rose', 'Golden'],
  fragrance: ['Rose', 'Amber', 'Oud', 'Velvet', 'Golden', 'Noir', 'Bloom', 'Musk', 'Luna', 'Jasmine'],
  body: ['Silk', 'Glow', 'Golden', 'Soft', 'Velvet', 'Nourish', 'Petal', 'Honey', 'Cloud', 'Dew'],
}

const categoryAccents = {
  skincare: ['Infusion', 'Essence', 'Therapy', 'Elixir', 'Renewal', 'Balance', 'Ritual', 'Complex', 'Veil', 'Boost'],
  haircare: ['Repair', 'Infusion', 'Therapy', 'Gloss', 'Rescue', 'Elixir', 'Softening', 'Revive', 'Shine', 'Mask'],
  makeup: ['Finish', 'Tint', 'Edit', 'Studio', 'Glow', 'Velvet', 'Touch', 'Sculpt', 'Flush', 'Fix'],
  fragrance: ['No. 1', 'Reserve', 'Essence', 'Veil', 'Mist', 'Edition', 'Elixir', 'Bloom', 'Aura', 'Absolu'],
  body: ['Polish', 'Butter', 'Souffle', 'Milk', 'Cream', 'Scrub', 'Ritual', 'Glow', 'Polish', 'Balm'],
}

const fallbackSubcategories = {
  skincare: ['serums', 'moisturizers', 'toners', 'cleansers', 'eye care', 'suncare', 'masks'],
  haircare: ['shampoo', 'conditioner', 'masks', 'styling', 'serum', 'oils'],
  makeup: ['foundation', 'lips', 'brows', 'blush', 'mascara', 'concealer', 'palette'],
  fragrance: ['perfume', 'body mist', 'eau de parfum', 'travel spray', 'attar'],
  body: ['scrubs', 'moisturizers', 'body wash', 'body oil', 'lotions', 'care'],
}

const rotatingBrands = ['ZaraBeauty', 'Lumière', 'Veloura', 'Maison Éclat', 'Néora']

function titleCase(value) {
  return value
    .split(' ')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

function buildGeneratedProduct(seed, index, nextId) {
  const descriptorList = categoryDescriptors[seed.category] || ['Signature']
  const accentList = categoryAccents[seed.category] || ['Edition']
  const subcategories = fallbackSubcategories[seed.category] || [seed.subCategory]
  const descriptor = descriptorList[index % descriptorList.length]
  const accent = accentList[(index + 3) % accentList.length]
  const subCategory = subcategories[index % subcategories.length]
  const productType = titleCase(subCategory)
  const brand = rotatingBrands[(index + nextId) % rotatingBrands.length]
  const price = Math.max(12, seed.price + ((index % 6) - 2) * 3 + Math.floor(index / 7))
  const originalPrice = Math.max(price, price + 6 + (index % 5) * 2)
  const rating = Number(Math.min(5, Math.max(4.1, seed.rating + ((index % 5) - 2) * 0.08)).toFixed(1))
  const reviews = seed.reviews + index * 11 + 20
  const stock = 18 + (index * 7) % 75
  const tags = Array.from(new Set([
    index % 4 === 0 ? 'bestseller' : null,
    index % 5 === 0 ? 'new' : null,
    seed.price >= 45 || index % 9 === 0 ? 'luxury' : null,
  ].filter(Boolean)))

  return {
    ...seed,
    id: nextId,
    name: `${descriptor} ${accent} ${productType}`,
    brand,
    subCategory,
    price,
    originalPrice,
    rating,
    reviews,
    stock,
    tags,
    description: `${descriptor} ${productType.toLowerCase()} designed for ${seed.category} lovers who want premium daily performance with a modern finish. ${seed.description}`,
    howToUse: seed.howToUse,
    ingredients: seed.ingredients,
    images: [...seed.images],
  }
}

function buildCatalog(targetPerCategory = 50) {
  const grouped = seedProducts.reduce((acc, product) => {
    acc[product.category] ||= []
    acc[product.category].push(product)
    return acc
  }, {})

  const expanded = []
  let nextId = Math.max(...seedProducts.map((product) => product.id)) + 1

  Object.entries(grouped).forEach(([category, categorySeeds]) => {
    const categoryProducts = [...categorySeeds]
    let generationIndex = 0

    while (categoryProducts.length < targetPerCategory) {
      const seed = categorySeeds[generationIndex % categorySeeds.length]
      categoryProducts.push(buildGeneratedProduct(seed, generationIndex, nextId))
      generationIndex += 1
      nextId += 1
    }

    expanded.push(...categoryProducts)
  })

  return expanded
}

export const products = buildCatalog(50)

export const categories = [
  {
    id: "skincare",
    label: "Skincare",
    description: "Glow-boosting routines",
    iconName: "Sparkle",
    color: "#fde8ef",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&q=80",
  },
  {
    id: "haircare",
    label: "Hair Care",
    description: "Nourish every strand",
    iconName: "Wind",
    color: "#f5e6d8",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80",
  },
  {
    id: "makeup",
    label: "Makeup",
    description: "Beauty that speaks",
    iconName: "Palette",
    color: "#fef9e7",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&q=80",
  },
  {
    id: "fragrance",
    label: "Fragrance",
    description: "Scents for the soul",
    iconName: "Drop",
    color: "#f0e6f6",
    image: "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=400&q=80",
  },
  {
    id: "body",
    label: "Body Care",
    description: "Head-to-toe luxury",
    iconName: "HandHeart",
    color: "#e8f5f0",
    image: "https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=400&q=80",
  },
];

export const bannerSlides = [
  {
    id: 1,
    title: "Sahista's Edit",
    subtitle: "Curated For Indian Weather",
    description: "Skincare that actually works. No sticky feeling, just hydrated, bouncy skin that thrives in heat and humidity.",
    cta: "Shop Sahista's Picks",
    ctaLink: "/products",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1400&q=80",
    fallback: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1400&q=80",
    badge: "Founder's Choice",
  },
  {
    id: 2,
    title: "The Oud Ritual",
    subtitle: "Bestselling Fragrance",
    description: "A scent that lingers. Our signature Rose Oud wears beautifully from morning meetings to evening dinners.",
    cta: "Discover the Scent",
    ctaLink: "/products?category=fragrance",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683702?w=1400&q=80",
    fallback: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=1400&q=80",
    badge: "Back In Stock",
  },
  {
    id: 3,
    title: "Restorative Body Care",
    subtitle: "Skip the Heavy Lotions",
    description: "Our whipped butters and golden scrubs melt instantly on contact for long-lasting, deep-layer softness.",
    cta: "Explore Body Care",
    ctaLink: "/products?category=body",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1400&q=80",
    fallback: "https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=1400&q=80",
    badge: "Trending Now",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Ayesha Rahman",
    city: "Mumbai",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80",
    rating: 5,
    text: "This serum took about a week before I noticed a difference, but my skin definitely feels much smoother now. Makeup sits so nicely on top of it.",
    product: "Rose Glow Hydrating Serum",
  },
  {
    id: 2,
    name: "Neha Patel",
    city: "Ahmedabad",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80",
    rating: 4,
    text: "I usually despise body creams because of the humidity here, but the Velvet Cream genuinely sinks in without that tacky feeling. Wish it came in a bigger tub though.",
    product: "Velvet Moisturizing Cream",
  },
  {
    id: 3,
    name: "Priya S.",
    city: "Bangalore",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80",
    rating: 5,
    text: "Can we talk about the packaging? It feels so premium on my vanity. The scent is strong at first spray but settles into a gorgeous woody rose.",
    product: "Rose Oud Eau de Parfum",
  },
  {
    id: 4,
    name: "Farah K.",
    city: "Delhi",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80",
    rating: 4,
    text: "My hair was severely damaged from coloring. This mask brought back my curl pattern. I use it once a week as a deep treatment.",
    product: "Coconut Silk Hair Mask",
  },
];
