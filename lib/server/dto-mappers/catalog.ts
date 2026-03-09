import type {
  CategorySummary,
  CreatorSummary,
  ProductDetail,
  ProductSummary,
} from "@/lib/server/types";
import type {
  CategoryRecord,
  CreatorRecord,
  ProductRecord,
} from "@/lib/server/repositories/catalog-repository";

function formatPrice(priceAmount: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(priceAmount / 100);
}

export function mapCategorySummary(record: CategoryRecord): CategorySummary {
  return {
    id: record.id,
    slug: record.slug,
    name: record.name,
    description: record.description,
    iconKey: record.iconKey,
    productCount: record._count.products,
    href: `/categories/${record.slug}`,
  };
}

export function mapProductSummary(record: ProductRecord): ProductSummary {
  return {
    id: record.id,
    slug: record.slug,
    name: record.name,
    brand: record.brand,
    creatorName: record.creator.name,
    priceAmount: record.priceAmount,
    currency: record.currency,
    priceLabel: formatPrice(record.priceAmount, record.currency),
    status: record.status,
    badge: record.badge,
    imagePath: record.imagePath,
    logoText: record.logoText,
    logoImagePath: record.logoImagePath,
    accentColors: record.accentColors,
    href: `/products/${record.slug}`,
    categories: record.categories.map(({ category }) => ({
      slug: category.slug,
      name: category.name,
      href: `/categories/${category.slug}`,
    })),
  };
}

export function mapProductDetail(record: ProductRecord): ProductDetail {
  return {
    ...mapProductSummary(record),
    creator: {
      id: record.creator.id,
      slug: record.creator.slug,
      name: record.creator.name,
      bio: record.creator.bio,
      avatarPath: record.creator.avatarPath,
      designCount: record.creator.designCount,
      href: `/creators/${record.creator.slug}`,
    },
  };
}

export function mapCreatorSummary(record: CreatorRecord): CreatorSummary {
  return {
    id: record.id,
    slug: record.slug,
    name: record.name,
    bio: record.bio,
    avatarPath: record.avatarPath,
    designCount: record.designCount,
    href: `/creators/${record.slug}`,
    products: record.products.map(mapProductSummary),
  };
}
