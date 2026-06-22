import { Card, EmptyState, PriorityBadge, SectionTitle } from "@/components/ui";
import type { CapabilityItem } from "@/lib/types";

export function CapabilityBreakdown({ items }: { items: CapabilityItem[] }) {
  return (
    <Card>
      <SectionTitle title="JD 能力拆解" description="从 JD 原文中抽取能力要求，并翻译成真实工作含义。" />
      <div className="overflow-x-auto p-5">
        {items.length ? (
          <table className="w-full min-w-[720px] border-separate border-spacing-0 text-left text-sm">
            <thead>
              <tr className="text-xs text-muted">
                <th className="border-b border-line pb-3 pr-4 font-medium">能力</th>
                <th className="border-b border-line pb-3 pr-4 font-medium">JD 依据</th>
                <th className="border-b border-line pb-3 pr-4 font-medium">真实含义</th>
                <th className="border-b border-line pb-3 font-medium">优先级</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={`${item.capability}-${index}`} className="align-top">
                  <td className="border-b border-line py-4 pr-4 font-medium text-ink">{item.capability}</td>
                  <td className="border-b border-line py-4 pr-4 leading-6 text-muted">{item.jd_evidence}</td>
                  <td className="border-b border-line py-4 pr-4 leading-6 text-ink">{item.real_meaning}</td>
                  <td className="border-b border-line py-4">
                    <PriorityBadge value={item.priority} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <EmptyState>还没有识别到明确能力项。</EmptyState>
        )}
      </div>
    </Card>
  );
}
