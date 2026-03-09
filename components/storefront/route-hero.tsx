import Link from "next/link";

import { cn } from "@/lib/utils";

type RouteHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  className?: string;
};

export function RouteHero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  className,
}: RouteHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-black/10 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.85),_rgba(230,230,230,1)_45%,_rgba(214,214,214,1)_100%)] pt-[calc(var(--site-header-offset)+16px)]",
        className,
      )}
    >
      <div className="absolute inset-0 bg-[linear-gradient(transparent_0%,transparent_78%,rgba(0,0,0,0.04)_78%,rgba(0,0,0,0.04)_79%,transparent_79%)] bg-[size:100%_30px] opacity-40" />
      <div className="relative mx-auto flex max-w-[1600px] flex-col gap-8 px-6 pb-16 pt-8 md:pb-20 md:pt-16">
        <span className="inline-flex w-fit rounded-full border border-black/10 bg-black px-4 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-white">
          {eyebrow}
        </span>
        <div className="max-w-4xl space-y-5">
          <h1 className="max-w-4xl text-5xl font-semibold tracking-[-0.05em] text-black md:text-7xl">
            {title}
          </h1>
          <p className="max-w-2xl text-base leading-7 text-black/70 md:text-lg">
            {description}
          </p>
        </div>
        {(primaryCta || secondaryCta) && (
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            {primaryCta ? (
              <Link
                href={primaryCta.href}
                className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-black/85"
              >
                {primaryCta.label}
              </Link>
            ) : null}
            {secondaryCta ? (
              <Link
                href={secondaryCta.href}
                className="inline-flex items-center justify-center rounded-full border border-black/15 bg-white/70 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-white"
              >
                {secondaryCta.label}
              </Link>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
