import { Prisma } from "@prisma/client";

import { getDb } from "@/lib/server/db";

const sessionInclude = Prisma.validator<Prisma.SessionInclude>()({
  user: true,
});

export type SessionRecord = Prisma.SessionGetPayload<{
  include: typeof sessionInclude;
}>;

export async function findUserByEmail(email: string) {
  return getDb().user.findUnique({
    where: { email },
    include: {
      passwordCredential: true,
    },
  });
}

export async function findUserById(id: string) {
  return getDb().user.findUnique({
    where: { id },
  });
}

export async function createUserWithPassword(input: {
  email: string;
  displayName: string;
  passwordHash: string;
}) {
  return getDb().user.create({
    data: {
      email: input.email,
      displayName: input.displayName,
      passwordCredential: {
        create: {
          passwordHash: input.passwordHash,
        },
      },
    },
  });
}

export async function createSession(input: {
  userId: string;
  tokenHash: string;
  expiresAt: Date;
}) {
  return getDb().session.create({
    data: input,
  });
}

export async function findSessionByTokenHash(tokenHash: string) {
  return getDb().session.findUnique({
    where: { tokenHash },
    include: sessionInclude,
  });
}

export async function deleteSessionByTokenHash(tokenHash: string) {
  return getDb().session.deleteMany({
    where: { tokenHash },
  });
}

export async function deleteExpiredSessionsForUser(userId: string) {
  return getDb().session.deleteMany({
    where: {
      userId,
      expiresAt: {
        lt: new Date(),
      },
    },
  });
}

export async function updateUserProfile(input: {
  userId: string;
  displayName: string;
}) {
  return getDb().user.update({
    where: {
      id: input.userId,
    },
    data: {
      displayName: input.displayName,
    },
  });
}
