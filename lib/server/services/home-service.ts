import { cache } from "react";

import { mapHomeResponse } from "@/lib/server/dto-mappers/home";
import { isDatabaseConfigured } from "@/lib/server/env";
import { fallbackHomeData } from "@/lib/server/fallback-data";
import { findHomeRecords } from "@/lib/server/repositories/home-repository";

function hasHomeContent(data: typeof fallbackHomeData) {
  return (
    data.heroSlides.length > 0 &&
    data.collections.length > 0 &&
    data.categories.length > 0 &&
    data.featuredCreators.length > 0
  );
}

export const getHomePageData = cache(async () => {
  if (!isDatabaseConfigured()) {
    return fallbackHomeData;
  }

  try {
    const records = await findHomeRecords();
    const data = mapHomeResponse(records);
    return hasHomeContent(data) ? data : fallbackHomeData;
  } catch (error) {
    console.error("Failed to load home data from database. Falling back to bundled data.", error);
    return fallbackHomeData;
  }
});
