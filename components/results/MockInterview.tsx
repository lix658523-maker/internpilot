import { MessageSquareText } from "lucide-react";
import { Card, EmptyState, SectionTitle } from "@/components/ui";
import type { MockInterviewItem } from "@/lib/types";

export function MockInterview({ items }: { items: MockInterviewItem[] }) {
  return (
    <Card>
      <SectionTitle title="模拟面试题" />
      <div className="grid gap-3 p-5">
        {items.length ? (
          items.map((item, index) => (
            <div key={index} className="rounded-md border border-line bg-surface p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                <span className="flex h-9 w-11 shrink-0 items-center justify-center rounded-md bg-white text-sm font-semibold text-brand">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex items-center gap-2 text-xs font-medium text-brand">
                    <MessageSquareText className="h-4 w-4" />
                    {item.type}
                  </div>
                  <p className="text-sm font-semibold leading-6 text-ink">{item.question}</p>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.why_asked}</p>
                  <p className="mt-2 text-sm leading-6 text-ink">答题框架：{item.answer_framework}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <EmptyState>暂无面试题。</EmptyState>
        )}
      </div>
    </Card>
  );
}
