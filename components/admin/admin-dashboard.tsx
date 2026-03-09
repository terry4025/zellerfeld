'use client'

import { useEffect, useState } from "react";
import Link from "next/link";

import { adminFetchJson, AdminAuthError } from "@/components/admin/admin-api";
import { useAdminAuth } from "@/components/admin/admin-auth-context";
import { adminResourceMeta, adminResourceValues } from "@/lib/shared/catalog";

type ResourceState = {
  count: number;
};

export function AdminDashboard() {
  const { secret, clearSecret } = useAdminAuth();
  const [data, setData] = useState<Partial<Record<(typeof adminResourceValues)[number], ResourceState>>>({});
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadDashboard() {
      if (!secret) {
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const responses = await Promise.all(
          adminResourceValues.map((resource) =>
            adminFetchJson<unknown[]>(`/api/admin/${resource}`, secret).then((payload) => ({
              resource,
              count: payload.data.length,
            })),
          ),
        );

        if (!isMounted) {
          return;
        }

        setData(
          Object.fromEntries(
            responses.map((response) => [
              response.resource,
              {
                count: response.count,
              },
            ]),
          ),
        );
      } catch (error) {
        if (!isMounted) {
          return;
        }

        if (error instanceof AdminAuthError) {
          clearSecret();
          return;
        }

        setError(error instanceof Error ? error.message : "Unable to load admin dashboard.");
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      isMounted = false;
    };
  }, [clearSecret, secret]);

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/45">
          Dashboard
        </p>
        <h1 className="text-4xl font-semibold tracking-[-0.05em]">Control published storefront data.</h1>
        <p className="max-w-2xl text-base leading-7 text-white/65">
          This dashboard sits directly on top of the existing admin API resources. Counts below are
          live reads from the same endpoints used for CRUD pages.
        </p>
      </div>

      {error ? (
        <div className="rounded-[28px] border border-red-500/30 bg-red-500/10 p-5 text-sm font-medium text-red-200">
          {error}
        </div>
      ) : null}

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {adminResourceValues.map((resource) => (
          <Link
            key={resource}
            href={`/admin/${resource}`}
            className="rounded-[28px] border border-white/10 bg-white/5 p-6 transition-transform duration-300 hover:-translate-y-1 hover:bg-white/8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/45">
              {adminResourceMeta[resource].singular}
            </p>
            <div className="mt-4 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold tracking-[-0.04em]">
                  {adminResourceMeta[resource].label}
                </h2>
                <p className="mt-3 text-sm leading-6 text-white/65">
                  {adminResourceMeta[resource].description}
                </p>
              </div>
              <div className="text-right">
                <p className="text-4xl font-semibold tracking-[-0.05em]">
                  {loading ? "..." : data[resource]?.count ?? 0}
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/35">
                  records
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
