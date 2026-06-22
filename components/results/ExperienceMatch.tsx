import { Card, EmptyState, PriorityBadge, SectionTitle } from "@/components/ui";
import type { ExperienceMatch as ExperienceMatchType } from "@/lib/types";

export function ExperienceMatch({ match }: { match: ExperienceMatchType }) {
  return (
    <Card>
      <SectionTitle title="经历匹配分析" description="只基于你提供的真实经历进行匹配，不补写不存在的履历。" />
      <div className="grid gap-5 p-5 lg:grid-cols-2">
        <div>
          <h3 className="mb-3 text-sm font-semibold text-ink">已匹配亮点</h3>
          <div className="space-y-3">
            {match.matched_points.length ? (
              match.matched_points.map((point, index) => (
                <div key={index} className="rounded-md border border-line bg-surface p-4">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-ink">{point.matched_capability}</p>
                    <PriorityBadge value={point.confidence} />
                  </div>
                  <p className="text-sm leading-6 text-muted">{point.user_experience}</p>
                  <p className="mt-2 text-sm leading-6 text-ink">{point.reason}</p>
                </div>
              ))
            ) : (
              <EmptyState>暂未找到足够明确的匹配经历。</EmptyState>
            )}
          </div>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold text-ink">弱匹配与缺口</h3>
          <div className="space-y-3">
            {match.unmatched_or_weak_points.length ? (
              match.unmatched_or_weak_points.map((point, index) => (
                <div key={index} className="rounded-md border border-amber-200 bg-amber-50 p-4">
                  <p className="text-sm font-medium text-ink">{point.capability}</p>
                  <p className="mt-2 text-sm leading-6 text-amber-800">{point.reason}</p>
                  <p className="mt-2 text-sm leading-6 text-ink">{point.suggestion}</p>
                </div>
              ))
            ) : (
              <EmptyState>没有明显弱匹配项。</EmptyState>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
