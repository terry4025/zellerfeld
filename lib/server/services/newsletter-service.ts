import { SubscriberStatus } from "@prisma/client";

import {
  createSubscriber,
  findSubscriberByEmail,
  resubscribeSubscriber,
} from "@/lib/server/repositories/newsletter-repository";

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export async function subscribeToNewsletter(email: string, source = "footer") {
  const normalizedEmail = normalizeEmail(email);
  const existingSubscriber = await findSubscriberByEmail(normalizedEmail);

  if (!existingSubscriber) {
    await createSubscriber(normalizedEmail, source);

    return {
      success: true as const,
      status: "subscribed" as const,
      email: normalizedEmail,
    };
  }

  if (existingSubscriber.status === SubscriberStatus.SUBSCRIBED) {
    return {
      success: true as const,
      status: "already_subscribed" as const,
      email: normalizedEmail,
    };
  }

  await resubscribeSubscriber(existingSubscriber.id, source);

  return {
    success: true as const,
    status: "resubscribed" as const,
    email: normalizedEmail,
  };
}
