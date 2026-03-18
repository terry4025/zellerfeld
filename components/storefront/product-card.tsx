'use client'

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import { shouldBypassImageOptimization } from "@/lib/shared/image-optimization";
import { WishlistButton } from "@/components/storefront/wishlist-button";
import type { ProductSummary } from "@/lib/server/types";
import { cn } from "@/lib/utils";

type ProductCardProps = {
  product: ProductSummary;
  index?: number;
  className?: string;
};

export function ProductCard({ product, index, className }: ProductCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Link
      href={product.href}
      className="block h-full"
    >
      <motion.div
        whileHover={shouldReduceMotion ? undefined : { y: -6 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "group flex h-full flex-col overflow-hidden rounded-[28px] border border-black/8 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.06)] transition-shadow duration-300 hover:shadow-[0_30px_80px_rgba(0,0,0,0.12)]",
          className,
        )}
      >
        <div className="relative aspect-[4/4.5] overflow-hidden bg-[#f6f6f6]">
          {typeof index === "number" ? (
            <div className="pointer-events-none absolute -left-5 -top-8 z-0 text-[180px] font-semibold tracking-[-0.1em] text-black/[0.05]">
              {String(index + 1).padStart(2, "0")}
            </div>
          ) : null}
          <Image
            src={product.imagePath}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
            unoptimized={shouldBypassImageOptimization(product.imagePath)}
          />
          {product.badge ? (
            <div className="absolute left-4 top-4 z-10">
              <span
                className={cn(
                  "inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] shadow-sm backdrop-blur-md",
                  product.status === "SOLD_OUT"
                    ? "border-white/15 bg-black/60 text-white"
                    : "border-black/10 bg-[#d9ff43] text-black",
                )}
              >
                {product.badge}
              </span>
            </div>
          ) : null}
          <div className="absolute right-4 top-4 z-10">
            <WishlistButton productId={product.id} size="sm" />
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-4 p-5">
          <div className="flex items-center gap-3">
            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-black/10 bg-black/5 font-semibold text-black">
              {product.logoImagePath ? (
                <Image
                  src={product.logoImagePath}
                  alt={product.brand}
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span>{product.logoText ?? product.brand.slice(0, 1)}</span>
              )}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-black/55">By {product.creatorName}</p>
              <h3 className="truncate text-lg font-semibold text-black">{product.name}</h3>
            </div>
          </div>
          <div className="mt-auto flex items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-lg font-semibold text-black">{product.priceLabel}</p>
              <div className="flex flex-wrap gap-2">
                {product.categories.slice(0, 2).map((category) => (
                  <span
                    key={category.slug}
                    className="rounded-full border border-black/10 bg-black/[0.03] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-black/55"
                  >
                    {category.name}
                  </span>
                ))}
              </div>
            </div>
            {product.accentColors.length > 0 ? (
              <div className="flex gap-1">
                {product.accentColors.slice(0, 4).map((color) => (
                  <span
                    key={color}
                    className="h-4 w-4 rounded-full border border-black/10"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
