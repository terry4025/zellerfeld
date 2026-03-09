import type { AdminResource, CollectionKindValue, ProductStatusValue } from "@/lib/server/constants";

export type CategorySummary = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  iconKey: string;
  productCount: number;
  href: string;
};

export type ProductSummary = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  creatorName: string;
  priceAmount: number;
  currency: string;
  priceLabel: string;
  status: ProductStatusValue;
  badge: string | null;
  imagePath: string;
  logoText: string | null;
  logoImagePath: string | null;
  accentColors: string[];
  href: string;
  categories: Pick<CategorySummary, "slug" | "name" | "href">[];
};

export type ProductDetail = ProductSummary & {
  creator: {
    id: string;
    slug: string;
    name: string;
    bio: string | null;
    avatarPath: string;
    designCount: number;
    href: string;
  };
};

export type ProductCollectionDto = {
  id: string;
  slug: string;
  kind: CollectionKindValue;
  title: string;
  description: string | null;
  items: ProductSummary[];
};

export type CreatorSummary = {
  id: string;
  slug: string;
  name: string;
  bio: string | null;
  avatarPath: string;
  designCount: number;
  href: string;
  products: ProductSummary[];
};

export type HeroSlideDto = {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  mediaPath: string;
};

export type TestimonialDto = {
  id: string;
  quote: string;
  author: string;
  rating: number;
  imagePath: string;
  company: string;
};

export type FaqDto = {
  id: string;
  question: string;
  answer: string;
};

export type HomeResponse = {
  heroSlides: HeroSlideDto[];
  collections: ProductCollectionDto[];
  categories: CategorySummary[];
  featuredCreators: CreatorSummary[];
  testimonials: TestimonialDto[];
  faqs: FaqDto[];
};

export type ProductListResponse = {
  items: ProductSummary[];
  nextCursor: string | null;
};

export type NewsletterSubscriptionResult = {
  success: true;
  status: "subscribed" | "already_subscribed" | "resubscribed";
  email: string;
};

export type SearchPageResult = {
  id: string;
  title: string;
  description: string;
  href: string;
};

export type CatalogSearchResponse = {
  query: string;
  products: ProductSummary[];
  creators: CreatorSummary[];
  categories: CategorySummary[];
  pages: SearchPageResult[];
  total: number;
};

export type AccountUser = {
  id: string;
  email: string;
  displayName: string;
  initials: string;
  createdAt: string;
};

export type AuthResponse = {
  success: true;
  user: AccountUser;
};

export type WishlistResponse = {
  items: ProductSummary[];
  productIds: string[];
};

export type StorefrontBootstrapResponse = {
  user: AccountUser | null;
  wishlistProductIds: string[];
};

export type AdminResponse = {
  resource: AdminResource;
  data: unknown;
};

export const EMPTY_HOME_RESPONSE: HomeResponse = {
  heroSlides: [],
  collections: [],
  categories: [],
  featuredCreators: [],
  testimonials: [],
  faqs: [],
};
