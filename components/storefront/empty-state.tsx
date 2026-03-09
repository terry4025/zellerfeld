import Link from "next/link";

type EmptyStateProps = {
  title: string;
  description: string;
  action?: {
    label: string;
    href: string;
  };
};

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="rounded-[32px] border border-black/10 bg-white/80 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.08)] md:p-10">
      <div className="max-w-xl space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/45">
          Nothing here yet
        </p>
        <h2 className="text-3xl font-semibold tracking-[-0.04em] text-black">{title}</h2>
        <p className="text-base leading-7 text-black/65">{description}</p>
        {action ? (
          <Link
            href={action.href}
            className="inline-flex rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-black/85"
          >
            {action.label}
          </Link>
        ) : null}
      </div>
    </div>
  );
}
