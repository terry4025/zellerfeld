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

export const collectionKindLabels: Record<CollectionKindValue, string> = {
  TOP_10: "Top 10",
  FEATURED_NEW_RELEASES: "Featured New Releases",
  CLASSIC_STYLES: "Classic Styles",
};

export const adminResourceMeta: Record<
  AdminResource,
  {
    label: string;
    singular: string;
    description: string;
  }
> = {
  products: {
    label: "Products",
    singular: "Product",
    description: "Manage the live shoe catalog and product media references.",
  },
  categories: {
    label: "Categories",
    singular: "Category",
    description: "Define storefront browsing categories and icon mappings.",
  },
  creators: {
    label: "Creators",
    singular: "Creator",
    description: "Control creator profiles, featured state, and display order.",
  },
  collections: {
    label: "Collections",
    singular: "Collection",
    description: "Curate the homepage and shop collections by product slug.",
  },
  "hero-slides": {
    label: "Hero Slides",
    singular: "Hero Slide",
    description: "Rotate the homepage hero media and headlines.",
  },
  testimonials: {
    label: "Testimonials",
    singular: "Testimonial",
    description: "Edit customer quotes, ratings, and supporting imagery.",
  },
  faqs: {
    label: "FAQs",
    singular: "FAQ",
    description: "Manage customer guidance and frequently asked questions.",
  },
};
