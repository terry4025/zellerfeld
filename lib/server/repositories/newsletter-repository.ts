import { SubscriberStatus } from "@prisma/client";

import { getDb } from "@/lib/server/db";

export async function findSubscriberByEmail(email: string) {
  return getDb().newsletterSubscriber.findUnique({
    where: {
      email,
    },
  });
}

export async function createSubscriber(email: string, source: string) {
  return getDb().newsletterSubscriber.create({
    data: {
      email,
      source,
      status: SubscriberStatus.SUBSCRIBED,
    },
  });
}

export async function resubscribeSubscriber(id: string, source: string) {
  return getDb().newsletterSubscriber.update({
    where: {
      id,
    },
    data: {
      source,
      status: SubscriberStatus.SUBSCRIBED,
      subscribedAt: new Date(),
      unsubscribedAt: null,
    },
  });
}
