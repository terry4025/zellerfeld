'use client'

import type { ProductSummary } from "@/lib/server/types";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { EmptyState } from "@/components/storefront/empty-state";
import { ProductCard } from "@/components/storefront/product-card";

type CatalogGridProps = {
  products: ProductSummary[];
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: {
    label: string;
    href: string;
  };
  showIndex?: boolean;
  animateKey?: string;
};

export function CatalogGrid({
  products,
  emptyTitle = "No products matched this view.",
  emptyDescription = "Try a different collection or category filter to keep exploring the catalog.",
  emptyAction,
  showIndex = false,
  animateKey,
}: CatalogGridProps) {
  const shouldReduceMotion = useReducedMotion();

  if (!products.length) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        action={emptyAction}
      />
    );
  }

  const grid = (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {products.map((product, index) => (
        <motion.div
          key={product.id}
          layout={!shouldReduceMotion}
          initial={animateKey && !shouldReduceMotion ? { opacity: 0, y: 22 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.38,
            ease: [0.22, 1, 0.36, 1],
            delay: shouldReduceMotion ? 0 : index * 0.035,
          }}
        >
          <ProductCard
            product={product}
            index={showIndex ? index : undefined}
          />
        </motion.div>
      ))}
    </div>
  );

  if (!animateKey) {
    return grid;
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={animateKey}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        {grid}
      </motion.div>
    </AnimatePresence>
  );
}
