import { mapCategorySummary, mapCreatorSummary, mapProductSummary } from "@/lib/server/dto-mappers/catalog";
import type { findHomeRecords } from "@/lib/server/repositories/home-repository";
import type { HomeResponse } from "@/lib/server/types";

type HomeRepositoryResponse = Awaited<ReturnType<typeof findHomeRecords>>;

export function mapHomeResponse(records: HomeRepositoryResponse): HomeResponse {
  return {
    heroSlides: records.heroSlides.map((slide) => ({
      id: slide.id,
      badge: slide.badge,
      title: slide.title,
      subtitle: slide.subtitle,
      mediaPath: slide.mediaPath,
    })),
    collections: records.collections.map((collection) => ({
      id: collection.id,
      slug: collection.slug,
      kind: collection.kind,
      title: collection.title,
      description: collection.description,
      items: collection.items.map((item) => mapProductSummary(item.product)),
    })),
    categories: records.categories.map(mapCategorySummary),
    featuredCreators: records.featuredCreators.map(mapCreatorSummary),
    testimonials: records.testimonials.map((testimonial) => ({
      id: testimonial.id,
      quote: testimonial.quote,
      author: testimonial.author,
      rating: testimonial.rating,
      imagePath: testimonial.imagePath,
      company: testimonial.company,
    })),
    faqs: records.faqs.map((faq) => ({
      id: faq.id,
      question: faq.question,
      answer: faq.answer,
    })),
  };
}
