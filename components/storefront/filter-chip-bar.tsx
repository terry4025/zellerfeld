'use client'

import { cn } from "@/lib/utils";

type FilterChipBarProps = {
  label: string;
  options: Array<{
    label: string;
    value: string;
  }>;
  activeValue?: string;
  onChange: (value?: string) => void;
  includeAll?: boolean;
  allLabel?: string;
};

export function FilterChipBar({
  label,
  options,
  activeValue,
  onChange,
  includeAll = true,
  allLabel = "All",
}: FilterChipBarProps) {
  return (
    <div className="space-y-3">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/45">{label}</p>
      <div className="flex flex-wrap gap-2">
        {includeAll ? (
          <button
            type="button"
            onClick={() => onChange(undefined)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              !activeValue
                ? "border-black bg-black text-white"
                : "border-black/10 bg-white/70 text-black/65 hover:bg-white",
            )}
          >
            {allLabel}
          </button>
        ) : null}
        {options.map((option) => {
          const isActive = option.value === activeValue;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(isActive ? undefined : option.value)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "border-black bg-black text-white"
                  : "border-black/10 bg-white/70 text-black/65 hover:bg-white",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
