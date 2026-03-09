'use client'

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";

const STORAGE_KEY = "zellerfeld-admin-secret";
const STORAGE_EVENT = "zellerfeld-admin-secret-change";

function subscribe(callback: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(STORAGE_EVENT, handler);

  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(STORAGE_EVENT, handler);
  };
}

function getSnapshot() {
  if (typeof window === "undefined") {
    return null;
  }

  return window.sessionStorage.getItem(STORAGE_KEY);
}

type AdminAuthContextValue = {
  secret: string | null;
  saveSecret: (value: string) => void;
  clearSecret: () => void;
};

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export function AdminAuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const secret = useSyncExternalStore(subscribe, getSnapshot, () => null);

  const value = useMemo<AdminAuthContextValue>(
    () => ({
      secret,
      saveSecret(nextSecret) {
        window.sessionStorage.setItem(STORAGE_KEY, nextSecret);
        window.dispatchEvent(new Event(STORAGE_EVENT));
      },
      clearSecret() {
        window.sessionStorage.removeItem(STORAGE_KEY);
        window.dispatchEvent(new Event(STORAGE_EVENT));
      },
    }),
    [secret],
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);

  if (!context) {
    throw new Error("useAdminAuth must be used inside AdminAuthProvider.");
  }

  return context;
}
