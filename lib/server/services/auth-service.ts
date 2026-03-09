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
  findUserById,
  updateUserProfile,
} from "@/lib/server/repositories/auth-repository";
import {
  createLocalSession,
  createLocalUserWithPassword,
  deleteExpiredLocalSessionsForUser,
  deleteLocalSessionByTokenHash,
  findLocalSessionByTokenHash,
  findLocalUserByEmail,
  findLocalUserById,
  updateLocalUserProfile,
} from "@/lib/server/local-store";
import type { AccountUser } from "@/lib/server/types";

function mapAccountUser(input: {
  id: string;
  email: string;
  displayName: string;
  createdAt: Date | string;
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
    createdAt: new Date(input.createdAt).toISOString(),
  };
}

async function createUserSession(userId: string) {
  const sessionToken = createSessionToken();
  const expiresAt = createSessionExpiryDate();

  if (isDatabaseConfigured()) {
    await deleteExpiredSessionsForUser(userId);
    await createSession({
      userId,
      tokenHash: hashSessionToken(sessionToken),
      expiresAt,
    });
  } else {
    await deleteExpiredLocalSessionsForUser(userId);
    await createLocalSession({
      userId,
      tokenHash: hashSessionToken(sessionToken),
      expiresAt,
    });
  }

  return {
    sessionToken,
    expiresAt,
  };
}

async function getAccountUserById(userId: string) {
  const user = isDatabaseConfigured()
    ? await findUserById(userId)
    : await findLocalUserById(userId);

  if (!user) {
    throw new HttpError(404, "User not found.");
  }

  return mapAccountUser(user);
}

export async function signUpAccount(input: {
  email: string;
  password: string;
  displayName: string;
}) {
  const email = normalizeEmail(input.email);
  const existingUser = isDatabaseConfigured()
    ? await findUserByEmail(email)
    : await findLocalUserByEmail(email);

  if (existingUser) {
    throw new HttpError(409, "An account with this email already exists.");
  }

  const displayName = input.displayName.trim();
  const passwordHash = hashPassword(input.password);
  const user = isDatabaseConfigured()
    ? await createUserWithPassword({
        email,
        displayName,
        passwordHash,
      })
    : await createLocalUserWithPassword({
        email,
        displayName,
        passwordHash,
      });
  const session = await createUserSession(user.id);

  return {
    user: mapAccountUser(user),
    ...session,
  };
}

export async function signInAccount(input: { email: string; password: string }) {
  const email = normalizeEmail(input.email);
  let userId: string;

  if (isDatabaseConfigured()) {
    const user = await findUserByEmail(email);
    const passwordHash = user?.passwordCredential?.passwordHash;

    if (!passwordHash || !verifyPassword(input.password, passwordHash)) {
      throw new HttpError(401, "Invalid email or password.");
    }

    userId = user.id;
  } else {
    const user = await findLocalUserByEmail(email);
    const passwordHash = user?.passwordHash;

    if (!passwordHash || !verifyPassword(input.password, passwordHash)) {
      throw new HttpError(401, "Invalid email or password.");
    }

    userId = user.id;
  }

  const accountUser = await getAccountUserById(userId);
  const session = await createUserSession(userId);

  return {
    user: accountUser,
    ...session,
  };
}

export async function signOutAccount(sessionToken: string | null) {
  if (!sessionToken) {
    return;
  }

  const tokenHash = hashSessionToken(sessionToken);

  if (isDatabaseConfigured()) {
    await deleteSessionByTokenHash(tokenHash);
  } else {
    await deleteLocalSessionByTokenHash(tokenHash);
  }
}

export async function getCurrentAccountUser(sessionToken: string | null) {
  if (!sessionToken) {
    return null;
  }

  const tokenHash = hashSessionToken(sessionToken);

  if (isDatabaseConfigured()) {
    const session = await findSessionByTokenHash(tokenHash);

    if (!session || session.expiresAt <= new Date()) {
      return null;
    }

    return mapAccountUser(session.user);
  }

  const session = await findLocalSessionByTokenHash(tokenHash);

  if (!session || new Date(session.expiresAt) <= new Date()) {
    return null;
  }

  const user = await findLocalUserById(session.userId);
  return user ? mapAccountUser(user) : null;
}

export async function updateCurrentAccountUser(input: {
  sessionToken: string | null;
  displayName: string;
}) {
  if (!input.sessionToken) {
    throw new HttpError(401, "You must be signed in to update your profile.");
  }

  const tokenHash = hashSessionToken(input.sessionToken);

  if (isDatabaseConfigured()) {
    const session = await findSessionByTokenHash(tokenHash);

    if (!session || session.expiresAt <= new Date()) {
      throw new HttpError(401, "Your session has expired. Sign in again.");
    }

    const user = await updateUserProfile({
      userId: session.userId,
      displayName: input.displayName.trim(),
    });

    return mapAccountUser(user);
  }

  const session = await findLocalSessionByTokenHash(tokenHash);

  if (!session || new Date(session.expiresAt) <= new Date()) {
    throw new HttpError(401, "Your session has expired. Sign in again.");
  }

  const user = await updateLocalUserProfile({
    userId: session.userId,
    displayName: input.displayName.trim(),
  }).catch(() => {
    throw new HttpError(404, "User not found.");
  });

  return mapAccountUser(user);
}
