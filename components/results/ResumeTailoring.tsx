import { FilePenLine } from "lucide-react";
import { Card, EmptyState, SectionTitle } from "@/components/ui";
import type { ResumeTailoring as ResumeTailoringType } from "@/lib/types";

export function ResumeTailoring({ tailoring }: { tailoring: ResumeTailoringType }) {
  return (
    <Card>
      <SectionTitle title="简历定制润色建议" description={tailoring.principle} />
      <div className="space-y-4 p-5">
        {tailoring.rewrite_suggestions.length ? (
          tailoring.rewrite_suggestions.map((item, index) => (
            <div key={index} className="rounded-md border border-line bg-surface p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink">
                <FilePenLine className="h-4 w-4 text-brand" />
                建议 {index + 1}
              </div>
              <div className="grid gap-4 lg:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-muted">原始经历</p>
                  <p className="mt-1 text-sm leading-6 text-ink">{item.original_experience}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted">面向 JD 的表达</p>
                  <p className="mt-1 text-sm leading-6 text-ink">{item.jd_targeted_version}</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted">{item.why_better}</p>
            </div>
          ))
        ) : (
          <EmptyState>没有可安全改写的真实经历，建议先补充真实项目或经历素材。</EmptyState>
        )}

        {tailoring.missing_experience_warning.length ? (
          <div className="rounded-md border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm font-semibold text-amber-900">缺失经历提醒</p>
            <ul className="mt-2 space-y-2 text-sm leading-6 text-amber-800">
              {tailoring.missing_experience_warning.map((warning, index) => (
                <li key={index}>• {warning}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </Card>
  );
}
