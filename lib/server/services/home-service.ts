import { cache } from "react";

import { mapHomeResponse } from "@/lib/server/dto-mappers/home";
import { isDatabaseConfigured } from "@/lib/server/env";
import { findHomeRecords } from "@/lib/server/repositories/home-repository";
import { EMPTY_HOME_RESPONSE } from "@/lib/server/types";

export const getHomePageData = cache(async () => {
  if (!isDatabaseConfigured()) {
    return EMPTY_HOME_RESPONSE;
  }

  const records = await findHomeRecords();
  return mapHomeResponse(records);
});
