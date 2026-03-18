'use client'

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ArrowLeft, KeyRound, LogOut, ShieldCheck } from "lucide-react";
import { usePathname } from "next/navigation";

import { useAdminAuth } from "@/components/admin/admin-auth-context";
import { adminResourceMeta, adminResourceValues } from "@/lib/shared/catalog";
import { cn } from "@/lib/utils";

function AdminGate() {
  const { saveSecret } = useAdminAuth();
  const [secretInput, setSecretInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!secretInput.trim()) {
      setError("Enter ADMIN_API_SECRET to continue.");
      return;
    }

    saveSecret(secretInput.trim());
    setError(null);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050505] px-6 py-16 text-white">
      <div className="w-full max-w-xl rounded-[36px] border border-white/10 bg-white/5 p-8 shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur-xl md:p-10">
        <div className="space-y-5">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white/65">
            <ShieldCheck size={16} />
            Secret-gated admin
          </div>
          <h1 className="text-4xl font-semibold tracking-[-0.05em]">
            Unlock the catalog control room.
          </h1>
          <p className="max-w-lg text-base leading-7 text-white/68">
            Admin access now expects two checks in the same browser tab: a signed-in storefront
            account plus the shared secret used for admin requests.
          </p>
          <p className="max-w-lg text-sm leading-6 text-white/48">
            If `ADMIN_ALLOWED_EMAILS` is configured on the server, only those signed-in accounts
            can unlock the CMS even when the secret is correct.
          </p>
        </div>

        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <label className="block space-y-2">
            <span className="text-sm font-medium text-white/75">ADMIN_API_SECRET</span>
            <div className="flex items-center gap-3 rounded-3xl border border-white/10 bg-black/40 px-4 py-3">
              <KeyRound size={18} className="text-white/45" />
              <input
                type="password"
                value={secretInput}
                onChange={(event) => setSecretInput(event.target.value)}
                className="w-full bg-transparent text-white outline-none placeholder:text-white/35"
                placeholder="Paste the shared secret"
                autoComplete="off"
              />
            </div>
          </label>
          {error ? <p className="text-sm font-medium text-red-400">{error}</p> : null}
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-white/85"
          >
            Unlock admin
          </button>
        </form>
      </div>
    </div>
  );
}

export function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { secret, clearSecret } = useAdminAuth();

  if (!secret) {
    return <AdminGate />;
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <div className="mx-auto grid min-h-screen max-w-[1800px] lg:grid-cols-[280px_1fr]">
        <aside className="border-b border-white/10 bg-black/50 p-6 lg:border-b-0 lg:border-r">
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/45">
                Admin
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-[-0.05em]">
                Zellerfeld CMS
              </h1>
            </div>

            <div className="space-y-2">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-medium text-white/65 transition-colors hover:text-white"
              >
                <ArrowLeft size={16} />
                Back to storefront
              </Link>
            </div>

            <nav className="space-y-2">
              <Link
                href="/admin"
                className={cn(
                  "block rounded-2xl px-4 py-3 text-sm font-semibold transition-colors",
                  pathname === "/admin"
                    ? "bg-white text-black"
                    : "bg-white/5 text-white/72 hover:bg-white/10 hover:text-white",
                )}
              >
                Dashboard
              </Link>
              {adminResourceValues.map((resource) => (
                <Link
                  key={resource}
                  href={`/admin/${resource}`}
                  className={cn(
                    "block rounded-2xl px-4 py-3 text-sm font-semibold transition-colors",
                    pathname === `/admin/${resource}`
                      ? "bg-white text-black"
                      : "bg-white/5 text-white/72 hover:bg-white/10 hover:text-white",
                  )}
                >
                  {adminResourceMeta[resource].label}
                </Link>
              ))}
            </nav>

            <button
              type="button"
              onClick={clearSecret}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white/72 transition-colors hover:bg-white hover:text-black"
            >
              <LogOut size={16} />
              Reset secret
            </button>
          </div>
        </aside>

        <div className="min-w-0">
          <div className="border-b border-white/10 bg-black/30 px-6 py-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/45">
              Secret authenticated
            </p>
          </div>
          <div className="px-6 py-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
