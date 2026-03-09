import type { ReactNode } from "react";

import {
  adminCreateSchemas,
  adminUpdateSchemas,
} from "@/lib/shared/admin-schemas";
import {
  adminResourceMeta,
  collectionKindLabels,
  collectionKindValues,
  productStatusValues,
  type AdminResource,
} from "@/lib/shared/catalog";

type LookupResource = "categories" | "creators" | "products";

type FieldOption = {
  label: string;
  value: string;
};

export type AdminFieldConfig =
  | {
      type: "text" | "textarea" | "number";
      name: string;
      label: string;
      placeholder?: string;
      description?: string;
    }
  | {
      type: "checkbox";
      name: string;
      label: string;
      description?: string;
    }
  | {
      type: "select";
      name: string;
      label: string;
      description?: string;
      options?: FieldOption[];
      optionsSource?: LookupResource;
    }
  | {
      type: "multiselect";
      name: string;
      label: string;
      description?: string;
      optionsSource: LookupResource;
    }
  | {
      type: "comma-list";
      name: string;
      label: string;
      description?: string;
      placeholder?: string;
    }
  | {
      type: "collection-items";
      name: string;
      label: string;
      description?: string;
      optionsSource: "products";
    };

export type AdminLookupMap = Partial<Record<LookupResource, any[]>>;

type AdminColumnConfig = {
  key: string;
  label: string;
  render: (record: any) => ReactNode;
};

export type AdminResourceConfig = {
  title: string;
  description: string;
  defaults: Record<string, any>;
  fields: AdminFieldConfig[];
  columns: AdminColumnConfig[];
  lookups?: LookupResource[];
  createSchema: (typeof adminCreateSchemas)[AdminResource];
  updateSchema: (typeof adminUpdateSchemas)[AdminResource];
  normalize?: (record: any) => Record<string, any>;
};

function renderPublished(record: { isPublished?: boolean }) {
  return record.isPublished ? "Published" : "Hidden";
}

function truncate(text: string | null | undefined, length = 56) {
  if (!text) {
    return "—";
  }

  return text.length > length ? `${text.slice(0, length)}...` : text;
}

export const adminResourceConfigs: Record<AdminResource, AdminResourceConfig> = {
  products: {
    title: adminResourceMeta.products.label,
    description: adminResourceMeta.products.description,
    defaults: {
      slug: "",
      name: "",
      brand: "",
      creatorSlug: "",
      priceAmount: 0,
      currency: "USD",
      status: "ACTIVE",
      badge: "",
      imagePath: "",
      logoText: "",
      logoImagePath: "",
      accentColors: [],
      categorySlugs: [],
      sortOrder: 0,
      isPublished: true,
    },
    lookups: ["creators", "categories"],
    fields: [
      { type: "text", name: "slug", label: "Slug" },
      { type: "text", name: "name", label: "Name" },
      { type: "text", name: "brand", label: "Brand" },
      {
        type: "select",
        name: "creatorSlug",
        label: "Creator",
        optionsSource: "creators",
      },
      { type: "number", name: "priceAmount", label: "Price amount (cents)" },
      { type: "text", name: "currency", label: "Currency" },
      {
        type: "select",
        name: "status",
        label: "Status",
        options: productStatusValues.map((value) => ({
          label: value.replace("_", " "),
          value,
        })),
      },
      { type: "text", name: "badge", label: "Badge" },
      { type: "text", name: "imagePath", label: "Image path" },
      { type: "text", name: "logoText", label: "Logo text" },
      { type: "text", name: "logoImagePath", label: "Logo image path" },
      {
        type: "comma-list",
        name: "accentColors",
        label: "Accent colors",
        placeholder: "#000000, #ffffff",
      },
      {
        type: "multiselect",
        name: "categorySlugs",
        label: "Categories",
        optionsSource: "categories",
      },
      { type: "number", name: "sortOrder", label: "Sort order" },
      { type: "checkbox", name: "isPublished", label: "Published" },
    ],
    columns: [
      { key: "name", label: "Name", render: (record) => record.name },
      { key: "creatorSlug", label: "Creator", render: (record) => record.creatorSlug },
      { key: "priceAmount", label: "Price", render: (record) => `$${(record.priceAmount / 100).toFixed(2)}` },
      { key: "status", label: "Status", render: (record) => record.status },
      { key: "published", label: "Published", render: renderPublished },
    ],
    createSchema: adminCreateSchemas.products,
    updateSchema: adminUpdateSchemas.products,
    normalize: (record) => ({
      ...record,
      badge: record.badge ?? "",
      logoText: record.logoText ?? "",
      logoImagePath: record.logoImagePath ?? "",
      accentColors: record.accentColors ?? [],
      categorySlugs: record.categorySlugs ?? [],
    }),
  },
  categories: {
    title: adminResourceMeta.categories.label,
    description: adminResourceMeta.categories.description,
    defaults: {
      slug: "",
      name: "",
      description: "",
      iconKey: "",
      sortOrder: 0,
      isPublished: true,
    },
    fields: [
      { type: "text", name: "slug", label: "Slug" },
      { type: "text", name: "name", label: "Name" },
      { type: "textarea", name: "description", label: "Description" },
      { type: "text", name: "iconKey", label: "Icon key" },
      { type: "number", name: "sortOrder", label: "Sort order" },
      { type: "checkbox", name: "isPublished", label: "Published" },
    ],
    columns: [
      { key: "name", label: "Name", render: (record) => record.name },
      { key: "slug", label: "Slug", render: (record) => record.slug },
      { key: "iconKey", label: "Icon", render: (record) => record.iconKey },
      { key: "published", label: "Published", render: renderPublished },
    ],
    createSchema: adminCreateSchemas.categories,
    updateSchema: adminUpdateSchemas.categories,
    normalize: (record) => ({
      ...record,
      description: record.description ?? "",
    }),
  },
  creators: {
    title: adminResourceMeta.creators.label,
    description: adminResourceMeta.creators.description,
    defaults: {
      slug: "",
      name: "",
      bio: "",
      avatarPath: "",
      designCount: 0,
      isFeatured: false,
      sortOrder: 0,
      isPublished: true,
    },
    fields: [
      { type: "text", name: "slug", label: "Slug" },
      { type: "text", name: "name", label: "Name" },
      { type: "textarea", name: "bio", label: "Bio" },
      { type: "text", name: "avatarPath", label: "Avatar path" },
      { type: "number", name: "designCount", label: "Design count" },
      { type: "checkbox", name: "isFeatured", label: "Featured creator" },
      { type: "number", name: "sortOrder", label: "Sort order" },
      { type: "checkbox", name: "isPublished", label: "Published" },
    ],
    columns: [
      { key: "name", label: "Name", render: (record) => record.name },
      { key: "designCount", label: "Designs", render: (record) => record.designCount },
      { key: "isFeatured", label: "Featured", render: (record) => (record.isFeatured ? "Yes" : "No") },
      { key: "published", label: "Published", render: renderPublished },
    ],
    createSchema: adminCreateSchemas.creators,
    updateSchema: adminUpdateSchemas.creators,
    normalize: (record) => ({
      ...record,
      bio: record.bio ?? "",
    }),
  },
  collections: {
    title: adminResourceMeta.collections.label,
    description: adminResourceMeta.collections.description,
    defaults: {
      slug: "",
      kind: "TOP_10",
      title: "",
      description: "",
      sortOrder: 0,
      isPublished: true,
      items: [],
    },
    lookups: ["products"],
    fields: [
      { type: "text", name: "slug", label: "Slug" },
      {
        type: "select",
        name: "kind",
        label: "Kind",
        options: collectionKindValues.map((value) => ({
          label: collectionKindLabels[value],
          value,
        })),
      },
      { type: "text", name: "title", label: "Title" },
      { type: "textarea", name: "description", label: "Description" },
      { type: "number", name: "sortOrder", label: "Sort order" },
      { type: "checkbox", name: "isPublished", label: "Published" },
      {
        type: "collection-items",
        name: "items",
        label: "Collection items",
        optionsSource: "products",
      },
    ],
    columns: [
      { key: "title", label: "Title", render: (record) => record.title },
      {
        key: "kind",
        label: "Kind",
        render: (record) =>
          collectionKindLabels[record.kind as keyof typeof collectionKindLabels] ?? record.kind,
      },
      { key: "items", label: "Items", render: (record) => record.items?.length ?? 0 },
      { key: "published", label: "Published", render: renderPublished },
    ],
    createSchema: adminCreateSchemas.collections,
    updateSchema: adminUpdateSchemas.collections,
    normalize: (record) => ({
      ...record,
      description: record.description ?? "",
      items: (record.items ?? []).map((item: any, index: number) => ({
        productSlug: item.productSlug,
        sortOrder: item.sortOrder ?? index + 1,
      })),
    }),
  },
  "hero-slides": {
    title: adminResourceMeta["hero-slides"].label,
    description: adminResourceMeta["hero-slides"].description,
    defaults: {
      badge: "",
      title: "",
      subtitle: "",
      mediaPath: "",
      sortOrder: 0,
      isPublished: true,
    },
    fields: [
      { type: "text", name: "badge", label: "Badge" },
      { type: "text", name: "title", label: "Title" },
      { type: "textarea", name: "subtitle", label: "Subtitle" },
      { type: "text", name: "mediaPath", label: "Media path" },
      { type: "number", name: "sortOrder", label: "Sort order" },
      { type: "checkbox", name: "isPublished", label: "Published" },
    ],
    columns: [
      { key: "title", label: "Title", render: (record) => record.title },
      { key: "badge", label: "Badge", render: (record) => record.badge },
      { key: "mediaPath", label: "Media", render: (record) => truncate(record.mediaPath, 28) },
      { key: "published", label: "Published", render: renderPublished },
    ],
    createSchema: adminCreateSchemas["hero-slides"],
    updateSchema: adminUpdateSchemas["hero-slides"],
  },
  testimonials: {
    title: adminResourceMeta.testimonials.label,
    description: adminResourceMeta.testimonials.description,
    defaults: {
      quote: "",
      author: "",
      rating: 5,
      imagePath: "",
      company: "Zellerfeld Shoe Company Inc.",
      sortOrder: 0,
      isPublished: true,
    },
    fields: [
      { type: "textarea", name: "quote", label: "Quote" },
      { type: "text", name: "author", label: "Author" },
      { type: "number", name: "rating", label: "Rating" },
      { type: "text", name: "imagePath", label: "Image path" },
      { type: "text", name: "company", label: "Company" },
      { type: "number", name: "sortOrder", label: "Sort order" },
      { type: "checkbox", name: "isPublished", label: "Published" },
    ],
    columns: [
      { key: "author", label: "Author", render: (record) => record.author },
      { key: "rating", label: "Rating", render: (record) => record.rating },
      { key: "company", label: "Company", render: (record) => truncate(record.company, 22) },
      { key: "published", label: "Published", render: renderPublished },
    ],
    createSchema: adminCreateSchemas.testimonials,
    updateSchema: adminUpdateSchemas.testimonials,
  },
  faqs: {
    title: adminResourceMeta.faqs.label,
    description: adminResourceMeta.faqs.description,
    defaults: {
      question: "",
      answer: "",
      sortOrder: 0,
      isPublished: true,
    },
    fields: [
      { type: "textarea", name: "question", label: "Question" },
      { type: "textarea", name: "answer", label: "Answer" },
      { type: "number", name: "sortOrder", label: "Sort order" },
      { type: "checkbox", name: "isPublished", label: "Published" },
    ],
    columns: [
      { key: "question", label: "Question", render: (record) => truncate(record.question, 42) },
      { key: "answer", label: "Answer", render: (record) => truncate(record.answer, 44) },
      { key: "published", label: "Published", render: renderPublished },
    ],
    createSchema: adminCreateSchemas.faqs,
    updateSchema: adminUpdateSchemas.faqs,
  },
};
