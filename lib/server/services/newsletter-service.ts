import { SubscriberStatus } from "@prisma/client";

import { isDatabaseConfigured } from "@/lib/server/env";
import {
  createLocalSubscriber,
  findLocalSubscriberByEmail,
  resubscribeLocalSubscriber,
} from "@/lib/server/local-store";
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
  const existingSubscriber = isDatabaseConfigured()
    ? await findSubscriberByEmail(normalizedEmail)
    : await findLocalSubscriberByEmail(normalizedEmail);

  if (!existingSubscriber) {
    if (isDatabaseConfigured()) {
      await createSubscriber(normalizedEmail, source);
    } else {
      await createLocalSubscriber(normalizedEmail, source);
    }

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

  if (isDatabaseConfigured()) {
    await resubscribeSubscriber(existingSubscriber.id, source);
  } else {
    await resubscribeLocalSubscriber(existingSubscriber.id, source);
  }

  return {
    success: true as const,
    status: "resubscribed" as const,
    email: normalizedEmail,
  };
}
