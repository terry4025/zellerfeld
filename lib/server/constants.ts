export const collectionKindValues = [
  "TOP_10",
  "FEATURED_NEW_RELEASES",
  "CLASSIC_STYLES",
] as const;

export const productStatusValues = [
  "ACTIVE",
  "SOLD_OUT",
  "COMING_SOON",
  "ARCHIVED",
] as const;

export const adminResourceValues = [
  "products",
  "categories",
  "creators",
  "collections",
  "hero-slides",
  "testimonials",
  "faqs",
] as const;

export type CollectionKindValue = (typeof collectionKindValues)[number];
export type ProductStatusValue = (typeof productStatusValues)[number];
export type AdminResource = (typeof adminResourceValues)[number];
