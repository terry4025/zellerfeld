import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

export type LocalUserRecord = {
  id: string;
  email: string;
  displayName: string;
  passwordHash: string;
  createdAt: string;
  updatedAt: string;
};

export type LocalSessionRecord = {
  id: string;
  userId: string;
  tokenHash: string;
  expiresAt: string;
  createdAt: string;
};

export type LocalNewsletterSubscriberRecord = {
  id: string;
  email: string;
  source: string;
  status: "SUBSCRIBED" | "UNSUBSCRIBED";
  subscribedAt: string;
  unsubscribedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type LocalWishlistItemRecord = {
  userId: string;
  productId: string;
  createdAt: string;
};

type LocalStoreData = {
  users: LocalUserRecord[];
  sessions: LocalSessionRecord[];
  newsletterSubscribers: LocalNewsletterSubscriberRecord[];
  wishlistItems: LocalWishlistItemRecord[];
};

const DATA_FILE = join(process.cwd(), ".local-data", "store.json");
const EMPTY_STORE: LocalStoreData = {
  users: [],
  sessions: [],
  newsletterSubscribers: [],
  wishlistItems: [],
};

let mutationQueue = Promise.resolve();

function cloneEmptyStore(): LocalStoreData {
  return {
    users: [],
    sessions: [],
    newsletterSubscribers: [],
    wishlistItems: [],
  };
}

async function ensureDataDirectory() {
  await mkdir(dirname(DATA_FILE), { recursive: true });
}

async function readStoreFromDisk(): Promise<LocalStoreData> {
  try {
    const raw = await readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<LocalStoreData>;

    return {
      users: parsed.users ?? [],
      sessions: parsed.sessions ?? [],
      newsletterSubscribers: parsed.newsletterSubscribers ?? [],
      wishlistItems: parsed.wishlistItems ?? [],
    };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return cloneEmptyStore();
    }

    throw error;
  }
}

async function writeStoreToDisk(store: LocalStoreData) {
  await ensureDataDirectory();
  const tempFile = `${DATA_FILE}.tmp`;
  await writeFile(tempFile, JSON.stringify(store, null, 2), "utf8");
  await rename(tempFile, DATA_FILE);
}

async function mutateStore<T>(mutator: (store: LocalStoreData) => Promise<T> | T): Promise<T> {
  const next = mutationQueue.then(async () => {
    const store = await readStoreFromDisk();
    const result = await mutator(store);
    await writeStoreToDisk(store);
    return result;
  });

  mutationQueue = next.then(
    () => undefined,
    () => undefined,
  );

  return next;
}

export async function readLocalStore() {
  return readStoreFromDisk();
}

export async function findLocalUserByEmail(email: string) {
  const store = await readLocalStore();
  return store.users.find((user) => user.email === email) ?? null;
}

export async function findLocalUserById(id: string) {
  const store = await readLocalStore();
  return store.users.find((user) => user.id === id) ?? null;
}

export async function createLocalUserWithPassword(input: {
  email: string;
  displayName: string;
  passwordHash: string;
}) {
  return mutateStore((store) => {
    const now = new Date().toISOString();
    const user: LocalUserRecord = {
      id: randomUUID(),
      email: input.email,
      displayName: input.displayName,
      passwordHash: input.passwordHash,
      createdAt: now,
      updatedAt: now,
    };

    store.users.push(user);
    return user;
  });
}

export async function updateLocalUserProfile(input: {
  userId: string;
  displayName: string;
}) {
  return mutateStore((store) => {
    const user = store.users.find((entry) => entry.id === input.userId);

    if (!user) {
      throw new Error("User not found.");
    }

    user.displayName = input.displayName;
    user.updatedAt = new Date().toISOString();

    return user;
  });
}

export async function findLocalSessionByTokenHash(tokenHash: string) {
  const store = await readLocalStore();
  return store.sessions.find((session) => session.tokenHash === tokenHash) ?? null;
}

export async function createLocalSession(input: {
  userId: string;
  tokenHash: string;
  expiresAt: Date;
}) {
  return mutateStore((store) => {
    const session: LocalSessionRecord = {
      id: randomUUID(),
      userId: input.userId,
      tokenHash: input.tokenHash,
      expiresAt: input.expiresAt.toISOString(),
      createdAt: new Date().toISOString(),
    };

    store.sessions.push(session);
    return session;
  });
}

export async function deleteLocalSessionByTokenHash(tokenHash: string) {
  return mutateStore((store) => {
    store.sessions = store.sessions.filter((session) => session.tokenHash !== tokenHash);
  });
}

export async function deleteExpiredLocalSessionsForUser(userId: string) {
  return mutateStore((store) => {
    const now = Date.now();
    store.sessions = store.sessions.filter(
      (session) => session.userId !== userId || new Date(session.expiresAt).getTime() > now,
    );
  });
}

export async function findLocalSubscriberByEmail(email: string) {
  const store = await readLocalStore();
  return store.newsletterSubscribers.find((entry) => entry.email === email) ?? null;
}

export async function createLocalSubscriber(email: string, source: string) {
  return mutateStore((store) => {
    const now = new Date().toISOString();
    const subscriber: LocalNewsletterSubscriberRecord = {
      id: randomUUID(),
      email,
      source,
      status: "SUBSCRIBED",
      subscribedAt: now,
      unsubscribedAt: null,
      createdAt: now,
      updatedAt: now,
    };

    store.newsletterSubscribers.push(subscriber);
    return subscriber;
  });
}

export async function resubscribeLocalSubscriber(id: string, source: string) {
  return mutateStore((store) => {
    const subscriber = store.newsletterSubscribers.find((entry) => entry.id === id);

    if (!subscriber) {
      throw new Error("Subscriber not found.");
    }

    const now = new Date().toISOString();
    subscriber.source = source;
    subscriber.status = "SUBSCRIBED";
    subscriber.subscribedAt = now;
    subscriber.unsubscribedAt = null;
    subscriber.updatedAt = now;

    return subscriber;
  });
}

export async function findLocalWishlistItemsByUserId(userId: string) {
  const store = await readLocalStore();
  return store.wishlistItems.filter((entry) => entry.userId === userId);
}

export async function createLocalWishlistItem(input: {
  userId: string;
  productId: string;
}) {
  return mutateStore((store) => {
    const exists = store.wishlistItems.some(
      (entry) => entry.userId === input.userId && entry.productId === input.productId,
    );

    if (!exists) {
      store.wishlistItems.push({
        userId: input.userId,
        productId: input.productId,
        createdAt: new Date().toISOString(),
      });
    }
  });
}

export async function deleteLocalWishlistItem(input: {
  userId: string;
  productId: string;
}) {
  return mutateStore((store) => {
    store.wishlistItems = store.wishlistItems.filter(
      (entry) => !(entry.userId === input.userId && entry.productId === input.productId),
    );
  });
}

export async function resetLocalStore() {
  return writeStoreToDisk(EMPTY_STORE);
}
