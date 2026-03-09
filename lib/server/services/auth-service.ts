import { HttpError } from "@/lib/server/errors";
import { isDatabaseConfigured } from "@/lib/server/env";
import { normalizeEmail } from "@/lib/shared/auth";
import { hashPassword, verifyPassword } from "@/lib/server/auth/password";
import {
  createSessionExpiryDate,
  createSessionToken,
  hashSessionToken,
} from "@/lib/server/auth/session";
import {
  createSession,
  createUserWithPassword,
  deleteExpiredSessionsForUser,
  deleteSessionByTokenHash,
  findSessionByTokenHash,
  findUserByEmail,
  updateUserProfile,
} from "@/lib/server/repositories/auth-repository";
import type { AccountUser } from "@/lib/server/types";

function assertAuthAvailable() {
  if (!isDatabaseConfigured()) {
    throw new HttpError(503, "Account features require a configured database.");
  }
}

function mapAccountUser(input: {
  id: string;
  email: string;
  displayName: string;
  createdAt: Date;
}): AccountUser {
  return {
    id: input.id,
    email: input.email,
    displayName: input.displayName,
    initials: input.displayName
      .split(/\s+/)
      .slice(0, 2)
      .map((chunk) => chunk[0]?.toUpperCase() ?? "")
      .join(""),
    createdAt: input.createdAt.toISOString(),
  };
}

async function createUserSession(userId: string) {
  await deleteExpiredSessionsForUser(userId);

  const sessionToken = createSessionToken();
  const expiresAt = createSessionExpiryDate();

  await createSession({
    userId,
    tokenHash: hashSessionToken(sessionToken),
    expiresAt,
  });

  return {
    sessionToken,
    expiresAt,
  };
}

export async function signUpAccount(input: {
  email: string;
  password: string;
  displayName: string;
}) {
  assertAuthAvailable();

  const email = normalizeEmail(input.email);
  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    throw new HttpError(409, "An account with this email already exists.");
  }

  const user = await createUserWithPassword({
    email,
    displayName: input.displayName.trim(),
    passwordHash: hashPassword(input.password),
  });
  const session = await createUserSession(user.id);

  return {
    user: mapAccountUser(user),
    ...session,
  };
}

export async function signInAccount(input: { email: string; password: string }) {
  assertAuthAvailable();

  const email = normalizeEmail(input.email);
  const user = await findUserByEmail(email);

  if (!user?.passwordCredential) {
    throw new HttpError(401, "Invalid email or password.");
  }

  if (!verifyPassword(input.password, user.passwordCredential.passwordHash)) {
    throw new HttpError(401, "Invalid email or password.");
  }

  const session = await createUserSession(user.id);

  return {
    user: mapAccountUser(user),
    ...session,
  };
}

export async function signOutAccount(sessionToken: string | null) {
  assertAuthAvailable();

  if (!sessionToken) {
    return;
  }

  await deleteSessionByTokenHash(hashSessionToken(sessionToken));
}

export async function getCurrentAccountUser(sessionToken: string | null) {
  assertAuthAvailable();

  if (!sessionToken) {
    return null;
  }

  const session = await findSessionByTokenHash(hashSessionToken(sessionToken));

  if (!session || session.expiresAt <= new Date()) {
    return null;
  }

  return mapAccountUser(session.user);
}

export async function updateCurrentAccountUser(input: {
  sessionToken: string | null;
  displayName: string;
}) {
  assertAuthAvailable();

  if (!input.sessionToken) {
    throw new HttpError(401, "You must be signed in to update your profile.");
  }

  const session = await findSessionByTokenHash(hashSessionToken(input.sessionToken));

  if (!session || session.expiresAt <= new Date()) {
    throw new HttpError(401, "Your session has expired. Sign in again.");
  }

  const user = await updateUserProfile({
    userId: session.userId,
    displayName: input.displayName.trim(),
  });

  return mapAccountUser(user);
}
