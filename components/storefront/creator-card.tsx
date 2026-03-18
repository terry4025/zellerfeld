import Image from "next/image";
import Link from "next/link";

import { shouldBypassImageOptimization } from "@/lib/shared/image-optimization";
import type { CreatorSummary } from "@/lib/server/types";

type CreatorCardProps = {
  creator: CreatorSummary;
};

export function CreatorCard({ creator }: CreatorCardProps) {
  return (
    <Link
      href={creator.href}
      className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-black/10 bg-black text-white shadow-[0_25px_80px_rgba(0,0,0,0.18)] transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-[4/4.3] overflow-hidden">
        <Image
          src={creator.avatarPath}
          alt={creator.name}
          fill
          className="object-cover opacity-85 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
          referrerPolicy="no-referrer"
          unoptimized={shouldBypassImageOptimization(creator.avatarPath)}
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-2xl font-semibold tracking-[-0.04em]">{creator.name}</h3>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
              {creator.designCount} designs
            </span>
          </div>
          <p className="line-clamp-3 text-sm leading-6 text-white/70">
            {creator.bio ?? "Creator profile and released products."}
          </p>
        </div>
        <div className="mt-auto space-y-2 border-t border-white/10 pt-4">
          {creator.products.slice(0, 3).map((product) => (
            <div key={product.id} className="flex items-center justify-between gap-4 text-sm">
              <span className="truncate font-medium text-white/85">{product.name}</span>
              <span className="text-white/45">{product.priceLabel}</span>
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}
