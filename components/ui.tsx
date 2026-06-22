import type { ReactNode } from "react";

export function Card({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-lg border border-line bg-panel shadow-soft ${className}`}>
      {children}
    </section>
  );
}

export function SectionTitle({
  title,
  description
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="border-b border-line px-5 py-4">
      <h2 className="text-base font-semibold text-ink">{title}</h2>
      {description ? <p className="mt-1 text-sm leading-6 text-muted">{description}</p> : null}
    </div>
  );
}

export function PriorityBadge({ value }: { value: string }) {
  const tone =
    value === "高"
      ? "border-red-200 bg-red-50 text-red-700"
      : value === "中"
        ? "border-amber-200 bg-amber-50 text-amber-700"
        : "border-slate-200 bg-slate-50 text-slate-600";

  return (
    <span className={`inline-flex shrink-0 rounded-full border px-2.5 py-1 text-xs font-medium ${tone}`}>
      {value}
    </span>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <p className="rounded-lg border border-dashed border-line bg-surface p-4 text-sm text-muted">{children}</p>;
}
