import { z } from "zod";

import {
  adminResourceValues,
  collectionKindValues,
  productStatusValues,
} from "@/lib/shared/catalog";

export const categoryBaseSchema = z.object({
  slug: z.string().trim().min(1),
  name: z.string().trim().min(1),
  description: z.string().trim().nullable().optional(),
  iconKey: z.string().trim().min(1),
  sortOrder: z.number().int().min(0).default(0),
  isPublished: z.boolean().default(true),
});

export const creatorBaseSchema = z.object({
  slug: z.string().trim().min(1),
  name: z.string().trim().min(1),
  bio: z.string().trim().nullable().optional(),
  avatarPath: z.string().trim().min(1),
  designCount: z.number().int().min(0).default(0),
  isFeatured: z.boolean().default(false),
  sortOrder: z.number().int().min(0).default(0),
  isPublished: z.boolean().default(true),
});

export const productBaseSchema = z.object({
  slug: z.string().trim().min(1),
  name: z.string().trim().min(1),
  brand: z.string().trim().min(1),
  creatorSlug: z.string().trim().min(1),
  priceAmount: z.number().int().min(0),
  currency: z.string().trim().length(3).default("USD"),
  status: z.enum(productStatusValues).default("ACTIVE"),
  badge: z.string().trim().nullable().optional(),
  imagePath: z.string().trim().min(1),
  logoText: z.string().trim().nullable().optional(),
  logoImagePath: z.string().trim().nullable().optional(),
  accentColors: z.array(z.string().trim().min(1)).default([]),
  categorySlugs: z.array(z.string().trim().min(1)).default([]),
  sortOrder: z.number().int().min(0).default(0),
  isPublished: z.boolean().default(true),
});

export const collectionItemSchema = z.object({
  productSlug: z.string().trim().min(1),
  sortOrder: z.number().int().min(1),
});

export const collectionBaseSchema = z.object({
  slug: z.string().trim().min(1),
  kind: z.enum(collectionKindValues),
  title: z.string().trim().min(1),
  description: z.string().trim().nullable().optional(),
  sortOrder: z.number().int().min(0).default(0),
  isPublished: z.boolean().default(true),
  items: z.array(collectionItemSchema).default([]),
});

export const heroSlideBaseSchema = z.object({
  badge: z.string().trim().min(1),
  title: z.string().trim().min(1),
  subtitle: z.string().trim().min(1),
  mediaPath: z.string().trim().min(1),
  sortOrder: z.number().int().min(0).default(0),
  isPublished: z.boolean().default(true),
});

export const testimonialBaseSchema = z.object({
  quote: z.string().trim().min(1),
  author: z.string().trim().min(1),
  rating: z.number().int().min(1).max(5).default(5),
  imagePath: z.string().trim().min(1),
  company: z.string().trim().min(1).default("Zellerfeld Shoe Company Inc."),
  sortOrder: z.number().int().min(0).default(0),
  isPublished: z.boolean().default(true),
});

export const faqBaseSchema = z.object({
  question: z.string().trim().min(1),
  answer: z.string().trim().min(1),
  sortOrder: z.number().int().min(0).default(0),
  isPublished: z.boolean().default(true),
});

export const adminResourceSchema = z.enum(adminResourceValues);

export const adminCreateSchemas = {
  products: productBaseSchema,
  categories: categoryBaseSchema,
  creators: creatorBaseSchema,
  collections: collectionBaseSchema,
  "hero-slides": heroSlideBaseSchema,
  testimonials: testimonialBaseSchema,
  faqs: faqBaseSchema,
} as const;

export const adminUpdateSchemas = {
  products: productBaseSchema.partial(),
  categories: categoryBaseSchema.partial(),
  creators: creatorBaseSchema.partial(),
  collections: collectionBaseSchema.partial(),
  "hero-slides": heroSlideBaseSchema.partial(),
  testimonials: testimonialBaseSchema.partial(),
  faqs: faqBaseSchema.partial(),
} as const;
