import type { CreatorSummary } from "@/lib/server/types";

import { CreatorCard } from "@/components/storefront/creator-card";
import { EmptyState } from "@/components/storefront/empty-state";

type CreatorStripProps = {
  creators: CreatorSummary[];
};

export function CreatorStrip({ creators }: CreatorStripProps) {
  if (!creators.length) {
    return (
      <EmptyState
        title="No creators are available yet."
        description="Once creators are published, they will appear here with their latest products."
        action={{ label: "Browse the catalog", href: "/shop" }}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
      {creators.map((creator) => (
        <CreatorCard key={creator.id} creator={creator} />
      ))}
    </div>
  );
}
