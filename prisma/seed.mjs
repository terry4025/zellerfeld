import "dotenv/config";

import {
  CollectionKind,
  PrismaClient,
  ProductStatus,
  SubscriberStatus,
} from "@prisma/client";
import { getProductAccentColors } from "../lib/shared/product-visuals.mjs";

const prisma = new PrismaClient();

const categories = [
  { slug: "sneakers", name: "Sneakers", iconKey: "sneakers", sortOrder: 1 },
  { slug: "casuals", name: "Casuals", iconKey: "casuals", sortOrder: 2 },
  { slug: "boots", name: "Boots", iconKey: "boots", sortOrder: 3 },
  { slug: "slides-mules", name: "Slides & Mules", iconKey: "slides-mules", sortOrder: 4 },
  { slug: "collectibles", name: "Collectibles", iconKey: "collectibles", sortOrder: 5 },
  { slug: "barefoots", name: "Barefoots", iconKey: "barefoots", sortOrder: 6 },
];

const creators = [
  ["nike", "NIKE", "/images/Product Image Cards image 1.png", 1, 10, false, "Experimental sportswear icon."],
  ["halo", "Halo", "/images/Product Image Cards 2.png", 1, 20, false, "Minimal future essentials."],
  [
    "trio-trapped-in-paradise",
    "trio - trapped in paradise",
    "/images/Product Image Cards 3.png",
    2,
    30,
    false,
    "Soft sculptural footwear experiments.",
  ],
  ["apthcry", "APTHCRY", "/images/Product Image Cards 4.png", 1, 40, false, "Sharp utility silhouettes."],
  ["atelier-rift", "Atelier Rift", "/images/Product Image Cards 5.png", 1, 50, false, "Open lattice clogs with sculpted heel geometry."],
  ["currentform", "Currentform", "/images/Product Image Cards 6.png", 1, 60, false, "Monolithic slip-ons shaped by wave-driven lines."],
  ["duneframe", "Duneframe", "/images/Product Image Cards 7.png", 1, 70, false, "Light knit runners wrapped in printed support frames."],
  ["redline-studio", "Redline Studio", "/images/Product Image Cards 8.png", 1, 80, false, "Color-saturated loafers with airy lattice underpinnings."],
  ["futurefoot", "Futurefoot", "/images/Product Image Cards 9.png", 1, 90, false, "Technical printed runners with aerospace-inspired detailing."],
  ["terraweave", "Terraweave", "/images/Product Image Cards 10.png", 1, 100, false, "Breathable lattice trainers built around natural-foot motion."],
  ["adro", "ADRO", "/images/Product Image Cards 2.png", 1, 110, false, "Color-forward new releases."],
  ["icakostika", "ICAKOSTIKA", "/images/Product Image Cards 3.png", 1, 120, false, "Organic lattice forms."],
  ["yggdrasil", "Yggdrasil", "/images/Product Image Cards 4.png", 1, 130, false, "Conceptual performance forms."],
  ["trotter-design", "Trotter Design", "/images/Product Image Cards image 1.png", 1, 140, false, "Lifestyle-first footwear design."],
  [
    "fused-footwear",
    "FUSED Footwear",
    "/images/Kugun (쿠군) - 강인한 밀리터리 부츠 스타일.png",
    1,
    150,
    false,
    "Heavy-duty printed boots and mules.",
  ],
  [
    "creator-4",
    "Creator 4",
    "/images/Classic 4 (클래식 4) - 시대를 초월한 미니멀 스니커즈.png",
    1,
    160,
    false,
    "Classic minimalist sneaker studies.",
  ],
  [
    "khamis-studio",
    "Khamis Studio",
    "/images/Selected Creators (크리에이터 프로필 사진 4종).png",
    3,
    1,
    true,
    "Future-native experimental studio.",
  ],
  [
    "namirumii",
    "NAMIRUMII",
    "/images/Selected Creators (크리에이터 프로필 사진 4종) 2.png",
    1,
    2,
    true,
    "Expressive mono-form experiments.",
  ],
  [
    "hek-lab",
    "HEK LAB",
    "/images/Selected Creators (크리에이터 프로필 사진 4종) 3.png",
    5,
    3,
    true,
    "Bio-inspired footwear systems.",
  ],
  [
    "spore",
    "Spore",
    "/images/Selected Creators (크리에이터 프로필 사진 4종) 4.png",
    2,
    4,
    true,
    "Soft textured slip-ons and hybrids.",
  ],
].map(([slug, name, avatarPath, designCount, sortOrder, isFeatured, bio]) => ({
  slug,
  name,
  avatarPath,
  designCount,
  sortOrder,
  isFeatured,
  bio,
}));

const products = [
  {
    slug: "air-max-95000",
    name: "AIR MAX 95000",
    brand: "NIKE",
    creatorSlug: "nike",
    priceAmount: 24900,
    status: ProductStatus.SOLD_OUT,
    badge: "Sold Out",
    imagePath: "/images/Product Image Cards image 1.png",
    logoImagePath: "https://picsum.photos/seed/logo-nike/100/100",
    categorySlugs: ["sneakers"],
    sortOrder: 1,
  },
  {
    slug: "halo-1",
    name: "Halo 1",
    brand: "Halo",
    creatorSlug: "halo",
    priceAmount: 13900,
    status: ProductStatus.SOLD_OUT,
    badge: "Sold Out",
    imagePath: "/images/Product Image Cards 2.png",
    logoImagePath: "https://picsum.photos/seed/logo-halo/100/100",
    categorySlugs: ["sneakers"],
    sortOrder: 2,
  },
  {
    slug: "mars-mellow-slide",
    name: "Mars Mellow Slide",
    brand: "CRO",
    creatorSlug: "trio-trapped-in-paradise",
    priceAmount: 14900,
    status: ProductStatus.ACTIVE,
    badge: "New Color",
    imagePath: "/images/Product Image Cards 3.png",
    logoImagePath: "https://picsum.photos/seed/logo-cro/100/100",
    categorySlugs: ["slides-mules"],
    sortOrder: 3,
  },
  {
    slug: "apthcry-mule",
    name: "APTHCRY Mule",
    brand: "APTHCRY",
    creatorSlug: "apthcry",
    priceAmount: 14900,
    status: ProductStatus.ACTIVE,
    badge: "New Color",
    imagePath: "/images/Product Image Cards 4.png",
    logoImagePath: "https://picsum.photos/seed/logo-apthcry/100/100",
    categorySlugs: ["slides-mules"],
    sortOrder: 4,
  },
  {
    slug: "ivory-rift-clog",
    name: "Ivory Rift Clog",
    brand: "Atelier Rift",
    creatorSlug: "atelier-rift",
    priceAmount: 14900,
    status: ProductStatus.ACTIVE,
    badge: "New Shape",
    imagePath: "/images/Product Image Cards 5.png",
    logoText: "AR",
    categorySlugs: ["slides-mules"],
    sortOrder: 5,
  },
  {
    slug: "blue-current-slip",
    name: "Blue Current Slip",
    brand: "Currentform",
    creatorSlug: "currentform",
    priceAmount: 18900,
    status: ProductStatus.ACTIVE,
    badge: "Trending",
    imagePath: "/images/Product Image Cards 6.png",
    logoText: "CF",
    categorySlugs: ["casuals"],
    sortOrder: 6,
  },
  {
    slug: "dune-frame-runner",
    name: "Dune Frame Runner",
    brand: "Duneframe",
    creatorSlug: "duneframe",
    priceAmount: 17900,
    status: ProductStatus.ACTIVE,
    badge: "New",
    imagePath: "/images/Product Image Cards 7.png",
    logoText: "D",
    categorySlugs: ["sneakers"],
    sortOrder: 7,
  },
  {
    slug: "crimson-drift-loafer",
    name: "Crimson Drift Loafer",
    brand: "Redline",
    creatorSlug: "redline-studio",
    priceAmount: 16900,
    status: ProductStatus.ACTIVE,
    badge: "Bestseller",
    imagePath: "/images/Product Image Cards 8.png",
    logoText: "R",
    categorySlugs: ["casuals"],
    sortOrder: 8,
  },
  {
    slug: "aero-forge-runner",
    name: "AERO Forge Runner",
    brand: "AERO",
    creatorSlug: "futurefoot",
    priceAmount: 28900,
    status: ProductStatus.ACTIVE,
    badge: "Limited",
    imagePath: "/images/Product Image Cards 9.png",
    logoText: "A",
    categorySlugs: ["sneakers"],
    sortOrder: 9,
  },
  {
    slug: "terra-weave-trainer",
    name: "Terra Weave Trainer",
    brand: "Terraweave",
    creatorSlug: "terraweave",
    priceAmount: 19900,
    status: ProductStatus.ACTIVE,
    badge: "Earth Tone",
    imagePath: "/images/Product Image Cards 10.png",
    logoText: "T",
    categorySlugs: ["barefoots"],
    sortOrder: 10,
  },
  {
    slug: "mars-mellow",
    name: "Mars Mellow",
    brand: "CRO",
    creatorSlug: "trio-trapped-in-paradise",
    priceAmount: 27900,
    status: ProductStatus.ACTIVE,
    badge: "New Color",
    imagePath: "/images/Product Image Cards image 1.png",
    logoText: "C",
    categorySlugs: ["slides-mules"],
    sortOrder: 11,
  },
  {
    slug: "reign",
    name: "REIGN",
    brand: "ADRO",
    creatorSlug: "adro",
    priceAmount: 18900,
    status: ProductStatus.ACTIVE,
    badge: "New Color",
    imagePath: "/images/Product Image Cards 2.png",
    logoText: "A",
    categorySlugs: ["sneakers"],
    sortOrder: 12,
  },
  {
    slug: "udon",
    name: "Udon",
    brand: "ICAKOSTIKA",
    creatorSlug: "icakostika",
    priceAmount: 14900,
    status: ProductStatus.ACTIVE,
    badge: "New Color",
    imagePath: "/images/Product Image Cards 3.png",
    logoText: "I",
    categorySlugs: ["casuals"],
    sortOrder: 13,
  },
  {
    slug: "oloid-ballerina",
    name: "Oloid Ballerina",
    brand: "Yggdrasil",
    creatorSlug: "yggdrasil",
    priceAmount: 18900,
    status: ProductStatus.ACTIVE,
    badge: "New Color",
    imagePath: "/images/Product Image Cards 4.png",
    logoText: "Y",
    categorySlugs: ["collectibles"],
    sortOrder: 14,
  },
  {
    slug: "jk-03",
    name: "JK-03",
    brand: "JK",
    creatorSlug: "trotter-design",
    priceAmount: 18900,
    status: ProductStatus.ACTIVE,
    imagePath: "/images/Product Image Cards image 1.png",
    logoText: "J",
    categorySlugs: ["sneakers"],
    sortOrder: 15,
  },
  {
    slug: "kugun",
    name: "Kugun",
    brand: "Kugun",
    creatorSlug: "fused-footwear",
    priceAmount: 18900,
    status: ProductStatus.ACTIVE,
    badge: "New Color",
    imagePath: "/images/Kugun (쿠군) - 강인한 밀리터리 부츠 스타일.png",
    logoText: "K",
    categorySlugs: ["boots"],
    sortOrder: 16,
  },
  {
    slug: "paca",
    name: "Paca",
    brand: "Paca",
    creatorSlug: "spore",
    priceAmount: 18900,
    status: ProductStatus.ACTIVE,
    imagePath: "/images/Paca (파카) - 포근한 알파카 느낌의 슬립온.png",
    logoText: "P",
    categorySlugs: ["slides-mules"],
    sortOrder: 17,
  },
  {
    slug: "classic-4",
    name: "Classic 4",
    brand: "Classic",
    creatorSlug: "creator-4",
    priceAmount: 18900,
    status: ProductStatus.ACTIVE,
    imagePath: "/images/Classic 4 (클래식 4) - 시대를 초월한 미니멀 스니커즈.png",
    logoText: "C",
    categorySlugs: ["sneakers"],
    sortOrder: 18,
  },
  {
    slug: "hezz",
    name: "HEZZ",
    brand: "Khamis Studio",
    creatorSlug: "khamis-studio",
    priceAmount: 16900,
    status: ProductStatus.ACTIVE,
    imagePath: "https://picsum.photos/seed/zellerfeld-shoe1/400/240",
    categorySlugs: ["collectibles"],
    sortOrder: 19,
  },
  {
    slug: "hezz-slide",
    name: "HEZZ SLIDE",
    brand: "Khamis Studio",
    creatorSlug: "khamis-studio",
    priceAmount: 14900,
    status: ProductStatus.ACTIVE,
    imagePath: "https://picsum.photos/seed/zellerfeld-shoe2/400/240",
    categorySlugs: ["slides-mules"],
    sortOrder: 20,
  },
  {
    slug: "ero",
    name: "ERO",
    brand: "Khamis Studio",
    creatorSlug: "khamis-studio",
    priceAmount: 17900,
    status: ProductStatus.ACTIVE,
    imagePath: "https://picsum.photos/seed/zellerfeld-shoe3/400/240",
    categorySlugs: ["sneakers"],
    sortOrder: 21,
  },
  {
    slug: "mono",
    name: "MONO",
    brand: "NAMIRUMII",
    creatorSlug: "namirumii",
    priceAmount: 15900,
    status: ProductStatus.ACTIVE,
    imagePath: "https://picsum.photos/seed/zellerfeld-shoe4/400/240",
    categorySlugs: ["casuals"],
    sortOrder: 22,
  },
  {
    slug: "brap",
    name: "BRAP",
    brand: "HEK LAB",
    creatorSlug: "hek-lab",
    priceAmount: 16900,
    status: ProductStatus.ACTIVE,
    imagePath: "https://picsum.photos/seed/zellerfeld-shoe5/400/240",
    categorySlugs: ["collectibles"],
    sortOrder: 23,
  },
  {
    slug: "pyr",
    name: "PYR",
    brand: "HEK LAB",
    creatorSlug: "hek-lab",
    priceAmount: 16900,
    status: ProductStatus.ACTIVE,
    imagePath: "https://picsum.photos/seed/zellerfeld-shoe6/400/240",
    categorySlugs: ["collectibles"],
    sortOrder: 24,
  },
  {
    slug: "eddy",
    name: "EDDY",
    brand: "HEK LAB",
    creatorSlug: "hek-lab",
    priceAmount: 16900,
    status: ProductStatus.ACTIVE,
    imagePath: "https://picsum.photos/seed/zellerfeld-shoe7/400/240",
    categorySlugs: ["collectibles"],
    sortOrder: 25,
  },
  {
    slug: "super-natural",
    name: "SUPER NATURAL",
    brand: "HEK LAB",
    creatorSlug: "hek-lab",
    priceAmount: 16900,
    status: ProductStatus.ACTIVE,
    imagePath: "https://picsum.photos/seed/zellerfeld-shoe8/400/240",
    categorySlugs: ["collectibles"],
    sortOrder: 26,
  },
  {
    slug: "nublado",
    name: "NUBLADO",
    brand: "HEK LAB",
    creatorSlug: "hek-lab",
    priceAmount: 16900,
    status: ProductStatus.ACTIVE,
    imagePath: "https://picsum.photos/seed/zellerfeld-shoe9/400/240",
    categorySlugs: ["collectibles"],
    sortOrder: 27,
  },
  {
    slug: "neosaur",
    name: "NEOSAUR",
    brand: "Spore",
    creatorSlug: "spore",
    priceAmount: 17900,
    status: ProductStatus.ACTIVE,
    imagePath: "https://picsum.photos/seed/zellerfeld-shoe11/400/240",
    categorySlugs: ["slides-mules"],
    sortOrder: 28,
  },
].map((product) => ({
  ...product,
  accentColors: getProductAccentColors(product.slug) ?? [],
}));

const collections = [
  {
    slug: "top-10",
    kind: CollectionKind.TOP_10,
    title: "Top 10",
    sortOrder: 1,
    items: [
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
    slug: "featured-new-releases",
    kind: CollectionKind.FEATURED_NEW_RELEASES,
    title: "Featured New Releases",
    sortOrder: 2,
    items: ["mars-mellow", "reign", "udon", "oloid-ballerina"],
  },
  {
    slug: "classic-styles",
    kind: CollectionKind.CLASSIC_STYLES,
    title: "Classic Styles",
    sortOrder: 3,
    items: ["jk-03", "kugun", "paca", "classic-4"],
  },
];

const heroSlides = [
  {
    badge: "Limited edition",
    title: "Halo 1",
    subtitle: "The next generation creates now.",
    mediaPath: "/video/Hero Section (hero 섹션 비디오배경 1).mp4",
    sortOrder: 1,
  },
  {
    badge: "Sold Out",
    title: "Huni Conch Slides",
    subtitle: "Huni's first footwear design.",
    mediaPath: "/video/Hero Section ( hero 섹션 비디오배경 2 ).mp4",
    sortOrder: 2,
  },
  {
    badge: "New Release",
    title: "NAMI SLIDE",
    subtitle: "Step into the future.",
    mediaPath: "/video/Hero Section ( hero 섹션 비디오배경 3 ).mp4",
    sortOrder: 3,
  },
];

const testimonials = [
  ["Really cool company that will change our shoe market!", "Jayson", 5, "/images/Testimonials (리뷰 섹션 배경 이미지).png", 1],
  [
    "Love the shoe. Shoe is soft and flexible. Only worn them around the house for now but will use heavily...",
    "Orel Farjounian",
    5,
    "/images/Testimonials (리뷰 섹션 배경 이미지)2.png",
    2,
  ],
  ["So soft! This shoe feels so relaxing and easy on my feet. ...", "Jayson", 5, "/images/Testimonials (리뷰 섹션 배경 이미지)3.png", 3],
  [
    "The Shoes feel really great on feet! so light, compared to a NIKE shoe, they are like feathers!",
    "Nico",
    5,
    "/images/Testimonials (리뷰 섹션 배경 이미지)4.png",
    4,
  ],
  [
    "These are hands down the most comfortable shoes I've ever worn. I've tried many brands, but nothin...",
    "Caleb G.",
    5,
    "/images/Testimonials (리뷰 섹션 배경 이미지)5.png",
    5,
  ],
].map(([quote, author, rating, imagePath, sortOrder]) => ({
  quote,
  author,
  rating,
  imagePath,
  sortOrder,
}));

const faqs = [
  {
    question: "How does it feel to wear a 3D printed shoe?",
    answer:
      "Wearing our 3D-printed shoes feels like a revolutionary experience! They're designed to hug your feet like a second skin, providing a stretch sensation that's both comfortable and breathable. You'll feel maximum cushioning with every step, thanks to our custom-engineered printed midsoles that offer softness and support. Plus, each pair is precision-fitted to the shape of your feet, ensuring a personalized fit that gets even better over time. It's like stepping into the future of footwear!",
    sortOrder: 1,
  },
  {
    question: "How do I scan my feet?",
    answer:
      "You can easily scan your feet using our mobile app. Just follow the step-by-step instructions provided in the app to capture accurate measurements.",
    sortOrder: 2,
  },
  {
    question: "What material are your shoes made from?",
    answer:
      "Our shoes are made from a proprietary, fully recyclable TPU material that is durable, flexible, and machine washable.",
    sortOrder: 3,
  },
  {
    question: "What is your return and exchange policy?",
    answer:
      "We offer a 30-day return policy for unworn shoes in their original packaging. Custom-fitted shoes may have specific return conditions.",
    sortOrder: 4,
  },
  {
    question: "Where do you ship and deliver to?",
    answer:
      "We currently ship worldwide. Shipping costs and delivery times vary depending on your location.",
    sortOrder: 5,
  },
  {
    question: "How can I launch my own footwear?",
    answer:
      "Join our Discord community and submit your designs. Our team reviews submissions regularly and selects creators to collaborate with.",
    sortOrder: 6,
  },
  {
    question: "Can I create samples to test my product?",
    answer:
      "Yes, selected creators can order prototypes of their designs to test fit, comfort, and aesthetics before launching.",
    sortOrder: 7,
  },
];

async function main() {
  await prisma.$transaction([
    prisma.productCollectionItem.deleteMany(),
    prisma.productCollection.deleteMany(),
    prisma.productCategory.deleteMany(),
    prisma.newsletterSubscriber.deleteMany(),
    prisma.heroSlide.deleteMany(),
    prisma.testimonial.deleteMany(),
    prisma.faq.deleteMany(),
    prisma.product.deleteMany(),
    prisma.creator.deleteMany(),
    prisma.category.deleteMany(),
  ]);

  const categoryIds = new Map();
  for (const category of categories) {
    const record = await prisma.category.create({
      data: {
        ...category,
        description: null,
        isPublished: true,
      },
    });
    categoryIds.set(category.slug, record.id);
  }

  const creatorIds = new Map();
  for (const creator of creators) {
    const record = await prisma.creator.create({
      data: {
        slug: creator.slug,
        name: creator.name,
        bio: creator.bio,
        avatarPath: creator.avatarPath,
        designCount: creator.designCount,
        isFeatured: creator.isFeatured,
        isPublished: true,
        sortOrder: creator.sortOrder,
      },
    });
    creatorIds.set(creator.slug, record.id);
  }

  const productIds = new Map();
  for (const product of products) {
    const record = await prisma.product.create({
      data: {
        slug: product.slug,
        name: product.name,
        brand: product.brand,
        creatorId: creatorIds.get(product.creatorSlug),
        priceAmount: product.priceAmount,
        currency: "USD",
        status: product.status,
        badge: product.badge ?? null,
        imagePath: product.imagePath,
        logoText: product.logoText ?? null,
        logoImagePath: product.logoImagePath ?? null,
        accentColors: product.accentColors ?? [],
        sortOrder: product.sortOrder,
        isPublished: true,
      },
    });

    productIds.set(product.slug, record.id);

    await prisma.productCategory.createMany({
      data: product.categorySlugs.map((categorySlug) => ({
        productId: record.id,
        categoryId: categoryIds.get(categorySlug),
      })),
    });
  }

  for (const collection of collections) {
    const record = await prisma.productCollection.create({
      data: {
        slug: collection.slug,
        kind: collection.kind,
        title: collection.title,
        description: null,
        sortOrder: collection.sortOrder,
        isPublished: true,
      },
    });

    await prisma.productCollectionItem.createMany({
      data: collection.items.map((productSlug, index) => ({
        collectionId: record.id,
        productId: productIds.get(productSlug),
        sortOrder: index + 1,
      })),
    });
  }

  await prisma.heroSlide.createMany({
    data: heroSlides.map((slide) => ({
      ...slide,
      isPublished: true,
    })),
  });

  await prisma.testimonial.createMany({
    data: testimonials.map((testimonial) => ({
      ...testimonial,
      company: "Zellerfeld Shoe Company Inc.",
      isPublished: true,
    })),
  });

  await prisma.faq.createMany({
    data: faqs.map((faq) => ({
      ...faq,
      isPublished: true,
    })),
  });

  await prisma.newsletterSubscriber.create({
    data: {
      email: "hello@zellerfeld.test",
      source: "seed",
      status: SubscriberStatus.SUBSCRIBED,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
