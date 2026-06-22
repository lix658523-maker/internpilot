import { Card, EmptyState, PriorityBadge, SectionTitle } from "@/components/ui";
import type { GapItem } from "@/lib/types";

export function GapAnalysis({ items }: { items: GapItem[] }) {
  return (
    <Card>
      <SectionTitle title="能力 Gap 识别" />
      <div className="grid gap-3 p-5 md:grid-cols-2">
        {items.length ? (
          items.map((item, index) => (
            <div
              key={`${item.gap}-${index}`}
              className={`rounded-md border p-4 ${
                item.priority === "高" ? "border-red-200 bg-red-50" : "border-line bg-surface"
              }`}
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-ink">{item.gap}</h3>
                <PriorityBadge value={item.priority} />
              </div>
              <p className="text-sm leading-6 text-muted">{item.impact}</p>
              <p className="mt-3 text-xs font-medium text-ink">
                {item.can_be_improved_short_term ? "可短期补强" : "需要中长期积累"}
              </p>
            </div>
          ))
        ) : (
          <EmptyState>暂未识别到明确 Gap。</EmptyState>
        )}
      </div>
    </Card>
  );
}
