import type {
  CategorySummary,
  CreatorSummary,
  FaqDto,
  HomeResponse,
  ProductCollectionDto,
  ProductDetail,
  ProductListResponse,
  ProductSummary,
  TestimonialDto,
} from "@/lib/server/types";
import type { CollectionKindValue } from "@/lib/server/constants";
import { getProductAccentColors } from "@/lib/shared/product-visuals.mjs";

type InternalProduct = {
  slug: string;
  creatorSlug: string;
  summary: ProductSummary;
};

type QueryFilter = {
  collection?: string;
  category?: string;
  creator?: string;
  limit: number;
  cursor?: string;
};

function formatPrice(priceAmount: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(priceAmount / 100);
}

const categoryBase = [
  { slug: "sneakers", name: "Sneakers", iconKey: "sneakers" },
  { slug: "casuals", name: "Casuals", iconKey: "casuals" },
  { slug: "boots", name: "Boots", iconKey: "boots" },
  { slug: "slides-mules", name: "Slides & Mules", iconKey: "slides-mules" },
  { slug: "collectibles", name: "Collectibles", iconKey: "collectibles" },
  { slug: "barefoots", name: "Barefoots", iconKey: "barefoots" },
];

const categoryRef = Object.fromEntries(
  categoryBase.map((category) => [
    category.slug,
    {
      slug: category.slug,
      name: category.name,
      href: `/categories/${category.slug}`,
    },
  ]),
);

function createProduct(args: {
  slug: string;
  name: string;
  brand: string;
  creatorSlug: string;
  creatorName: string;
  priceAmount: number;
  badge?: string | null;
  imagePath: string;
  logoText?: string | null;
  logoImagePath?: string | null;
  accentColors?: string[];
  status?: ProductSummary["status"];
  categorySlugs: string[];
}) {
  const summary: ProductSummary = {
    id: args.slug,
    slug: args.slug,
    name: args.name,
    brand: args.brand,
    creatorName: args.creatorName,
    priceAmount: args.priceAmount,
    currency: "USD",
    priceLabel: formatPrice(args.priceAmount),
    status: args.status ?? "ACTIVE",
    badge: args.badge ?? null,
    imagePath: args.imagePath,
    logoText: args.logoText ?? null,
    logoImagePath: args.logoImagePath ?? null,
    accentColors: args.accentColors ?? getProductAccentColors(args.slug) ?? [],
    href: `/products/${args.slug}`,
    categories: args.categorySlugs.map((slug) => categoryRef[slug]),
  };

  return {
    slug: args.slug,
    creatorSlug: args.creatorSlug,
    summary,
  } satisfies InternalProduct;
}

const allProducts = [
  createProduct({
    slug: "air-max-95000",
    name: "AIR MAX 95000",
    brand: "NIKE",
    creatorSlug: "nike",
    creatorName: "NIKE",
    priceAmount: 24900,
    status: "SOLD_OUT",
    badge: "Sold Out",
    imagePath: "/images/Product Image Cards image 1.png",
    logoImagePath: "https://picsum.photos/seed/logo-nike/100/100",
    categorySlugs: ["sneakers"],
  }),
  createProduct({
    slug: "halo-1",
    name: "Halo 1",
    brand: "Halo",
    creatorSlug: "halo",
    creatorName: "Halo",
    priceAmount: 13900,
    status: "SOLD_OUT",
    badge: "Sold Out",
    imagePath: "/images/Product Image Cards 2.png",
    logoImagePath: "https://picsum.photos/seed/logo-halo/100/100",
    categorySlugs: ["sneakers"],
  }),
  createProduct({
    slug: "mars-mellow-slide",
    name: "Mars Mellow Slide",
    brand: "CRO",
    creatorSlug: "trio-trapped-in-paradise",
    creatorName: "trio - trapped in paradise",
    priceAmount: 14900,
    badge: "New Color",
    imagePath: "/images/Product Image Cards 3.png",
    logoImagePath: "https://picsum.photos/seed/logo-cro/100/100",
    categorySlugs: ["slides-mules"],
  }),
  createProduct({
    slug: "apthcry-mule",
    name: "APTHCRY Mule",
    brand: "APTHCRY",
    creatorSlug: "apthcry",
    creatorName: "APTHCRY",
    priceAmount: 14900,
    badge: "New Color",
    imagePath: "/images/Product Image Cards 4.png",
    logoImagePath: "https://picsum.photos/seed/logo-apthcry/100/100",
    categorySlugs: ["slides-mules"],
  }),
  createProduct({
    slug: "ivory-rift-clog",
    name: "Ivory Rift Clog",
    brand: "Atelier Rift",
    creatorSlug: "atelier-rift",
    creatorName: "Atelier Rift",
    priceAmount: 14900,
    badge: "New Shape",
    imagePath: "/images/Product Image Cards 5.png",
    logoText: "AR",
    categorySlugs: ["slides-mules"],
  }),
  createProduct({
    slug: "blue-current-slip",
    name: "Blue Current Slip",
    brand: "Currentform",
    creatorSlug: "currentform",
    creatorName: "Currentform",
    priceAmount: 18900,
    badge: "Trending",
    imagePath: "/images/Product Image Cards 6.png",
    logoText: "CF",
    categorySlugs: ["casuals"],
  }),
  createProduct({
    slug: "dune-frame-runner",
    name: "Dune Frame Runner",
    brand: "Duneframe",
    creatorSlug: "duneframe",
    creatorName: "Duneframe",
    priceAmount: 17900,
    badge: "New",
    imagePath: "/images/Product Image Cards 7.png",
    logoText: "D",
    categorySlugs: ["sneakers"],
  }),
  createProduct({
    slug: "crimson-drift-loafer",
    name: "Crimson Drift Loafer",
    brand: "Redline",
    creatorSlug: "redline-studio",
    creatorName: "Redline Studio",
    priceAmount: 16900,
    badge: "Bestseller",
    imagePath: "/images/Product Image Cards 8.png",
    logoText: "R",
    categorySlugs: ["casuals"],
  }),
  createProduct({
    slug: "aero-forge-runner",
    name: "AERO Forge Runner",
    brand: "AERO",
    creatorSlug: "futurefoot",
    creatorName: "Futurefoot",
    priceAmount: 28900,
    badge: "Limited",
    imagePath: "/images/Product Image Cards 9.png",
    logoText: "A",
    categorySlugs: ["sneakers"],
  }),
  createProduct({
    slug: "terra-weave-trainer",
    name: "Terra Weave Trainer",
    brand: "Terraweave",
    creatorSlug: "terraweave",
    creatorName: "Terraweave",
    priceAmount: 19900,
    badge: "Earth Tone",
    imagePath: "/images/Product Image Cards 10.png",
    logoText: "T",
    categorySlugs: ["barefoots"],
  }),
  createProduct({
    slug: "mars-mellow",
    name: "Mars Mellow",
    brand: "CRO",
    creatorSlug: "trio-trapped-in-paradise",
    creatorName: "trio - trapped in paradise",
    priceAmount: 27900,
    badge: "New Color",
    imagePath: "/images/Product Image Cards image 1.png",
    logoText: "C",
    categorySlugs: ["slides-mules"],
  }),
  createProduct({
    slug: "reign",
    name: "REIGN",
    brand: "ADRO",
    creatorSlug: "adro",
    creatorName: "ADRO",
    priceAmount: 18900,
    badge: "New Color",
    imagePath: "/images/Product Image Cards 2.png",
    logoText: "A",
    categorySlugs: ["sneakers"],
  }),
  createProduct({
    slug: "udon",
    name: "Udon",
    brand: "ICAKOSTIKA",
    creatorSlug: "icakostika",
    creatorName: "ICAKOSTIKA",
    priceAmount: 14900,
    badge: "New Color",
    imagePath: "/images/Product Image Cards 3.png",
    logoText: "I",
    categorySlugs: ["casuals"],
  }),
  createProduct({
    slug: "oloid-ballerina",
    name: "Oloid Ballerina",
    brand: "Yggdrasil",
    creatorSlug: "yggdrasil",
    creatorName: "Yggdrasil",
    priceAmount: 18900,
    badge: "New Color",
    imagePath: "/images/Product Image Cards 4.png",
    logoText: "Y",
    categorySlugs: ["collectibles"],
  }),
  createProduct({
    slug: "jk-03",
    name: "JK-03",
    brand: "JK",
    creatorSlug: "trotter-design",
    creatorName: "Trotter Design",
    priceAmount: 18900,
    imagePath: "/images/Product Image Cards image 1.png",
    logoText: "J",
    categorySlugs: ["sneakers"],
  }),
  createProduct({
    slug: "kugun",
    name: "Kugun",
    brand: "Kugun",
    creatorSlug: "fused-footwear",
    creatorName: "FUSED Footwear",
    priceAmount: 18900,
    badge: "New Color",
    imagePath: "/images/Kugun (쿠군) - 강인한 밀리터리 부츠 스타일.png",
    logoText: "K",
    categorySlugs: ["boots"],
  }),
  createProduct({
    slug: "paca",
    name: "Paca",
    brand: "Paca",
    creatorSlug: "spore",
    creatorName: "Spore",
    priceAmount: 18900,
    imagePath: "/images/Paca (파카) - 포근한 알파카 느낌의 슬립온.png",
    logoText: "P",
    categorySlugs: ["slides-mules"],
  }),
  createProduct({
    slug: "classic-4",
    name: "Classic 4",
    brand: "Classic",
    creatorSlug: "creator-4",
    creatorName: "Creator 4",
    priceAmount: 18900,
    imagePath: "/images/Classic 4 (클래식 4) - 시대를 초월한 미니멀 스니커즈.png",
    logoText: "C",
    categorySlugs: ["sneakers"],
  }),
  createProduct({
    slug: "hezz",
    name: "HEZZ",
    brand: "Khamis Studio",
    creatorSlug: "khamis-studio",
    creatorName: "Khamis Studio",
    priceAmount: 16900,
    imagePath: "https://picsum.photos/seed/zellerfeld-shoe1/400/240",
    categorySlugs: ["collectibles"],
  }),
  createProduct({
    slug: "hezz-slide",
    name: "HEZZ SLIDE",
    brand: "Khamis Studio",
    creatorSlug: "khamis-studio",
    creatorName: "Khamis Studio",
    priceAmount: 14900,
    imagePath: "https://picsum.photos/seed/zellerfeld-shoe2/400/240",
    categorySlugs: ["slides-mules"],
  }),
  createProduct({
    slug: "ero",
    name: "ERO",
    brand: "Khamis Studio",
    creatorSlug: "khamis-studio",
    creatorName: "Khamis Studio",
    priceAmount: 17900,
    imagePath: "https://picsum.photos/seed/zellerfeld-shoe3/400/240",
    categorySlugs: ["sneakers"],
  }),
  createProduct({
    slug: "mono",
    name: "MONO",
    brand: "NAMIRUMII",
    creatorSlug: "namirumii",
    creatorName: "NAMIRUMII",
    priceAmount: 15900,
    imagePath: "https://picsum.photos/seed/zellerfeld-shoe4/400/240",
    categorySlugs: ["casuals"],
  }),
  createProduct({
    slug: "brap",
    name: "BRAP",
    brand: "HEK LAB",
    creatorSlug: "hek-lab",
    creatorName: "HEK LAB",
    priceAmount: 16900,
    imagePath: "https://picsum.photos/seed/zellerfeld-shoe5/400/240",
    categorySlugs: ["collectibles"],
  }),
  createProduct({
    slug: "pyr",
    name: "PYR",
    brand: "HEK LAB",
    creatorSlug: "hek-lab",
    creatorName: "HEK LAB",
    priceAmount: 16900,
    imagePath: "https://picsum.photos/seed/zellerfeld-shoe6/400/240",
    categorySlugs: ["collectibles"],
  }),
  createProduct({
    slug: "eddy",
    name: "EDDY",
    brand: "HEK LAB",
    creatorSlug: "hek-lab",
    creatorName: "HEK LAB",
    priceAmount: 16900,
    imagePath: "https://picsum.photos/seed/zellerfeld-shoe7/400/240",
    categorySlugs: ["collectibles"],
  }),
  createProduct({
    slug: "super-natural",
    name: "SUPER NATURAL",
    brand: "HEK LAB",
    creatorSlug: "hek-lab",
    creatorName: "HEK LAB",
    priceAmount: 16900,
    imagePath: "https://picsum.photos/seed/zellerfeld-shoe8/400/240",
    categorySlugs: ["collectibles"],
  }),
  createProduct({
    slug: "nublado",
    name: "NUBLADO",
    brand: "HEK LAB",
    creatorSlug: "hek-lab",
    creatorName: "HEK LAB",
    priceAmount: 16900,
    imagePath: "https://picsum.photos/seed/zellerfeld-shoe9/400/240",
    categorySlugs: ["collectibles"],
  }),
  createProduct({
    slug: "neosaur",
    name: "NEOSAUR",
    brand: "Spore",
    creatorSlug: "spore",
    creatorName: "Spore",
    priceAmount: 17900,
    imagePath: "https://picsum.photos/seed/zellerfeld-shoe11/400/240",
    categorySlugs: ["slides-mules"],
  }),
];

const productBySlug = Object.fromEntries(allProducts.map((product) => [product.slug, product]));

const collectionMap = [
  {
    id: "top-10",
    slug: "top-10",
    kind: "TOP_10",
    title: "Top 10",
    productSlugs: [
      "air-max-95000",
      "halo-1",
      "mars-mellow-slide",
      "apthcry-mule",
      "ivory-rift-clog",
      "blue-current-slip",
      "dune-frame-runner",
      "crimson-drift-loafer",
      "aero-forge-runner",
      "terra-weave-trainer",
    ],
  },
  {
    id: "featured-new-releases",
    slug: "featured-new-releases",
    kind: "FEATURED_NEW_RELEASES",
    title: "Featured New Releases",
    productSlugs: ["mars-mellow", "reign", "udon", "oloid-ballerina"],
  },
  {
    id: "classic-styles",
    slug: "classic-styles",
    kind: "CLASSIC_STYLES",
    title: "Classic Styles",
    productSlugs: ["jk-03", "kugun", "paca", "classic-4"],
  },
] satisfies Array<{
  id: string;
  slug: string;
  kind: CollectionKindValue;
  title: string;
  productSlugs: string[];
}>;

const fallbackCollections: ProductCollectionDto[] = collectionMap.map((collection) => ({
  id: collection.id,
  slug: collection.slug,
  kind: collection.kind,
  title: collection.title,
  description: null,
  items: collection.productSlugs.map((slug) => productBySlug[slug].summary),
}));

const fallbackCategories: CategorySummary[] = categoryBase.map((category) => ({
  id: category.slug,
  slug: category.slug,
  name: category.name,
  description: null,
  iconKey: category.iconKey,
  productCount: allProducts.filter((product) =>
    product.summary.categories.some((productCategory) => productCategory.slug === category.slug),
  ).length,
  href: `/categories/${category.slug}`,
}));

const creatorMeta: Record<
  string,
  {
    name: string;
    bio: string | null;
    avatarPath: string;
    isFeatured: boolean;
    sortOrder: number;
  }
> = {
  nike: {
    name: "NIKE",
    bio: "Experimental sportswear icon.",
    avatarPath: "/images/Product Image Cards image 1.png",
    isFeatured: false,
    sortOrder: 10,
  },
  halo: {
    name: "Halo",
    bio: "Minimal future essentials.",
    avatarPath: "/images/Product Image Cards 2.png",
    isFeatured: false,
    sortOrder: 20,
  },
  "trio-trapped-in-paradise": {
    name: "trio - trapped in paradise",
    bio: "Soft sculptural footwear experiments.",
    avatarPath: "/images/Product Image Cards 3.png",
    isFeatured: false,
    sortOrder: 30,
  },
  apthcry: {
    name: "APTHCRY",
    bio: "Sharp utility silhouettes.",
    avatarPath: "/images/Product Image Cards 4.png",
    isFeatured: false,
    sortOrder: 40,
  },
  "atelier-rift": {
    name: "Atelier Rift",
    bio: "Open lattice clogs with sculpted heel geometry.",
    avatarPath: "/images/Product Image Cards 5.png",
    isFeatured: false,
    sortOrder: 50,
  },
  currentform: {
    name: "Currentform",
    bio: "Monolithic slip-ons shaped by wave-driven lines.",
    avatarPath: "/images/Product Image Cards 6.png",
    isFeatured: false,
    sortOrder: 60,
  },
  duneframe: {
    name: "Duneframe",
    bio: "Light knit runners wrapped in printed support frames.",
    avatarPath: "/images/Product Image Cards 7.png",
    isFeatured: false,
    sortOrder: 70,
  },
  "redline-studio": {
    name: "Redline Studio",
    bio: "Color-saturated loafers with airy lattice underpinnings.",
    avatarPath: "/images/Product Image Cards 8.png",
    isFeatured: false,
    sortOrder: 80,
  },
  futurefoot: {
    name: "Futurefoot",
    bio: "Technical printed runners with aerospace-inspired detailing.",
    avatarPath: "/images/Product Image Cards 9.png",
    isFeatured: false,
    sortOrder: 90,
  },
  terraweave: {
    name: "Terraweave",
    bio: "Breathable lattice trainers built around natural-foot motion.",
    avatarPath: "/images/Product Image Cards 10.png",
    isFeatured: false,
    sortOrder: 100,
  },
  adro: {
    name: "ADRO",
    bio: "Color-forward new releases.",
    avatarPath: "/images/Product Image Cards 2.png",
    isFeatured: false,
    sortOrder: 110,
  },
  icakostika: {
    name: "ICAKOSTIKA",
    bio: "Organic lattice forms.",
    avatarPath: "/images/Product Image Cards 3.png",
    isFeatured: false,
    sortOrder: 120,
  },
  yggdrasil: {
    name: "Yggdrasil",
    bio: "Conceptual performance forms.",
    avatarPath: "/images/Product Image Cards 4.png",
    isFeatured: false,
    sortOrder: 130,
  },
  "trotter-design": {
    name: "Trotter Design",
    bio: "Lifestyle-first footwear design.",
    avatarPath: "/images/Product Image Cards image 1.png",
    isFeatured: false,
    sortOrder: 140,
  },
  "fused-footwear": {
    name: "FUSED Footwear",
    bio: "Heavy-duty printed boots and mules.",
    avatarPath: "/images/Kugun (쿠군) - 강인한 밀리터리 부츠 스타일.png",
    isFeatured: false,
    sortOrder: 150,
  },
  "creator-4": {
    name: "Creator 4",
    bio: "Classic minimalist sneaker studies.",
    avatarPath: "/images/Classic 4 (클래식 4) - 시대를 초월한 미니멀 스니커즈.png",
    isFeatured: false,
    sortOrder: 160,
  },
  "khamis-studio": {
    name: "Khamis Studio",
    bio: "Future-native experimental studio.",
    avatarPath: "/images/Selected Creators (크리에이터 프로필 사진 4종).png",
    isFeatured: true,
    sortOrder: 1,
  },
  namirumii: {
    name: "NAMIRUMII",
    bio: "Expressive mono-form experiments.",
    avatarPath: "/images/Selected Creators (크리에이터 프로필 사진 4종) 2.png",
    isFeatured: true,
    sortOrder: 2,
  },
  "hek-lab": {
    name: "HEK LAB",
    bio: "Bio-inspired footwear systems.",
    avatarPath: "/images/Selected Creators (크리에이터 프로필 사진 4종) 3.png",
    isFeatured: true,
    sortOrder: 3,
  },
  spore: {
    name: "Spore",
    bio: "Soft textured slip-ons and hybrids.",
    avatarPath: "/images/Selected Creators (크리에이터 프로필 사진 4종) 4.png",
    isFeatured: true,
    sortOrder: 4,
  },
};

const fallbackCreators: CreatorSummary[] = Object.entries(
  allProducts.reduce<Record<string, ProductSummary[]>>((accumulator, product) => {
    if (!accumulator[product.creatorSlug]) {
      accumulator[product.creatorSlug] = [];
    }

    accumulator[product.creatorSlug].push(product.summary);
    return accumulator;
  }, {}),
)
  .map(([slug, products]) => {
    const meta = creatorMeta[slug] ?? {
      name: products[0]?.creatorName ?? slug,
      bio: null,
      avatarPath: products[0]?.imagePath ?? "/images/Product Image Cards image 1.png",
      isFeatured: false,
      sortOrder: 999,
    };

    return {
      id: slug,
      slug,
      name: meta.name,
      bio: meta.bio,
      avatarPath: meta.avatarPath,
      designCount: products.length,
      href: `/creators/${slug}`,
      products,
    } satisfies CreatorSummary;
  })
  .sort(
    (left, right) =>
      (creatorMeta[left.slug]?.sortOrder ?? 999) - (creatorMeta[right.slug]?.sortOrder ?? 999),
  );

const featuredCreators: CreatorSummary[] = fallbackCreators.filter(
  (creator) => creatorMeta[creator.slug]?.isFeatured,
);

const fallbackHeroSlides = [
  {
    id: "hero-1",
    badge: "Limited edition",
    title: "Halo 1",
    subtitle: "The next generation creates now.",
    mediaPath: "/video/Hero Section (hero 섹션 비디오배경 1).mp4",
  },
  {
    id: "hero-2",
    badge: "Sold Out",
    title: "Huni Conch Slides",
    subtitle: "Huni's first footwear design.",
    mediaPath: "/video/Hero Section ( hero 섹션 비디오배경 2 ).mp4",
  },
  {
    id: "hero-3",
    badge: "New Release",
    title: "NAMI SLIDE",
    subtitle: "Step into the future.",
    mediaPath: "/video/Hero Section ( hero 섹션 비디오배경 3 ).mp4",
  },
];

const fallbackTestimonials: TestimonialDto[] = [
  {
    id: "testimonial-1",
    quote: "Really cool company that will change our shoe market!",
    author: "Jayson",
    rating: 5,
    imagePath: "/images/Testimonials (리뷰 섹션 배경 이미지).png",
    company: "Zellerfeld Shoe Company Inc.",
  },
  {
    id: "testimonial-2",
    quote:
      "Love the shoe. Shoe is soft and flexible. Only worn them around the house for now but will use heavily...",
    author: "Orel Farjounian",
    rating: 5,
    imagePath: "/images/Testimonials (리뷰 섹션 배경 이미지)2.png",
    company: "Zellerfeld Shoe Company Inc.",
  },
  {
    id: "testimonial-3",
    quote: "So soft! This shoe feels so relaxing and easy on my feet. ...",
    author: "Jayson",
    rating: 5,
    imagePath: "/images/Testimonials (리뷰 섹션 배경 이미지)3.png",
    company: "Zellerfeld Shoe Company Inc.",
  },
  {
    id: "testimonial-4",
    quote: "The Shoes feel really great on feet! so light, compared to a NIKE shoe, they are like feathers!",
    author: "Nico",
    rating: 5,
    imagePath: "/images/Testimonials (리뷰 섹션 배경 이미지)4.png",
    company: "Zellerfeld Shoe Company Inc.",
  },
  {
    id: "testimonial-5",
    quote: "These are hands down the most comfortable shoes I've ever worn. I've tried many brands, but nothin...",
    author: "Caleb G.",
    rating: 5,
    imagePath: "/images/Testimonials (리뷰 섹션 배경 이미지)5.png",
    company: "Zellerfeld Shoe Company Inc.",
  },
];

const fallbackFaqs: FaqDto[] = [
  {
    id: "faq-1",
    question: "How does it feel to wear a 3D printed shoe?",
    answer:
      "Wearing our 3D-printed shoes feels like a revolutionary experience! They're designed to hug your feet like a second skin, providing a stretch sensation that's both comfortable and breathable. You'll feel maximum cushioning with every step, thanks to our custom-engineered printed midsoles that offer softness and support. Plus, each pair is precision-fitted to the shape of your feet, ensuring a personalized fit that gets even better over time. It's like stepping into the future of footwear!",
  },
  {
    id: "faq-2",
    question: "How do I scan my feet?",
    answer:
      "You can easily scan your feet using our mobile app. Just follow the step-by-step instructions provided in the app to capture accurate measurements.",
  },
  {
    id: "faq-3",
    question: "What material are your shoes made from?",
    answer:
      "Our shoes are made from a proprietary, fully recyclable TPU material that is durable, flexible, and machine washable.",
  },
  {
    id: "faq-4",
    question: "What is your return and exchange policy?",
    answer:
      "We offer a 30-day return policy for unworn shoes in their original packaging. Custom-fitted shoes may have specific return conditions.",
  },
  {
    id: "faq-5",
    question: "Where do you ship and deliver to?",
    answer:
      "We currently ship worldwide. Shipping costs and delivery times vary depending on your location.",
  },
  {
    id: "faq-6",
    question: "How can I launch my own footwear?",
    answer:
      "Join our Discord community and submit your designs. Our team reviews submissions regularly and selects creators to collaborate with.",
  },
  {
    id: "faq-7",
    question: "Can I create samples to test my product?",
    answer:
      "Yes, selected creators can order prototypes of their designs to test fit, comfort, and aesthetics before launching.",
  },
];

export const fallbackHomeData: HomeResponse = {
  heroSlides: fallbackHeroSlides,
  collections: fallbackCollections,
  categories: fallbackCategories,
  featuredCreators,
  testimonials: fallbackTestimonials,
  faqs: fallbackFaqs,
};

export function queryFallbackProducts(filter: QueryFilter): ProductListResponse {
  let items = allProducts;

  if (filter.collection) {
    const normalized = filter.collection.trim().toUpperCase();
    const collection = fallbackCollections.find(
      (entry) => entry.slug === filter.collection || entry.kind === normalized,
    );
    const allowed = new Set(collection?.items.map((item) => item.slug) ?? []);
    items = items.filter((product) => allowed.has(product.slug));
  }

  if (filter.category) {
    items = items.filter((product) =>
      product.summary.categories.some((category) => category.slug === filter.category),
    );
  }

  if (filter.creator) {
    items = items.filter((product) => product.creatorSlug === filter.creator);
  }

  const startIndex = filter.cursor
    ? Math.max(
        0,
        items.findIndex((product) => product.slug === filter.cursor) + 1,
      )
    : 0;
  const sliced = items.slice(startIndex, startIndex + filter.limit + 1);
  const hasNext = sliced.length > filter.limit;
  const resultItems = hasNext ? sliced.slice(0, filter.limit) : sliced;

  return {
    items: resultItems.map((product) => product.summary),
    nextCursor: hasNext ? resultItems[resultItems.length - 1]?.slug ?? null : null,
  };
}

export function getFallbackProductBySlug(slug: string): ProductDetail | null {
  const product = productBySlug[slug];
  if (!product) return null;

  const creator = featuredCreators.find((entry) => entry.slug === product.creatorSlug);

  return {
    ...product.summary,
    creator: creator
      ? {
          id: creator.id,
          slug: creator.slug,
          name: creator.name,
          bio: creator.bio,
          avatarPath: creator.avatarPath,
          designCount: creator.designCount,
          href: creator.href,
        }
      : {
          id: product.creatorSlug,
          slug: product.creatorSlug,
          name: product.summary.creatorName,
          bio: null,
          avatarPath: product.summary.imagePath,
          designCount: 1,
          href: `/creators/${product.creatorSlug}`,
        },
  };
}

export function getFallbackProductSummaryById(id: string) {
  return allProducts.find((product) => product.summary.id === id)?.summary ?? null;
}

export function getFallbackCategories() {
  return fallbackCategories;
}

export function getFallbackCreators() {
  return fallbackCreators;
}

export function getFallbackCreatorBySlug(slug: string) {
  return fallbackCreators.find((creator) => creator.slug === slug) ?? null;
}
