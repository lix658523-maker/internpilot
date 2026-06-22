import { BookOpen, CheckSquare, FolderKanban } from "lucide-react";
import type { ReactNode } from "react";
import { Card, EmptyState, SectionTitle } from "@/components/ui";
import type { ActionPackage as ActionPackageType } from "@/lib/types";

export function ActionPackage({ action }: { action: ActionPackageType }) {
  return (
    <Card>
      <SectionTitle title="行动准备包" description="按你的准备周期生成可交付的准备任务。" />
      <div className="grid gap-4 p-5 lg:grid-cols-3">
        <Panel title="学习资源" icon={<BookOpen className="h-4 w-4" />}>
          {action.learning_resources.length ? (
            action.learning_resources.map((item, index) => (
              <div key={index} className="rounded-md border border-line bg-surface p-3">
                <div className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white text-xs font-semibold text-brand">
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-5 text-ink">{item.topic}</p>
                    <p className="mt-1 text-xs font-medium text-brand">{item.recommended_resource_type}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-6 text-muted">{item.why_needed}</p>
                <p className="mt-2 text-sm leading-6 text-ink">{item.task}</p>
              </div>
            ))
          ) : (
            <EmptyState>暂无学习任务。</EmptyState>
          )}
        </Panel>

        <Panel title="项目补强" icon={<FolderKanban className="h-4 w-4" />}>
          {action.project_boosting_suggestions.length ? (
            action.project_boosting_suggestions.map((item, index) => (
              <div key={index} className="rounded-md border border-line bg-surface p-3">
                <div className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white text-xs font-semibold text-brand">
                    {index + 1}
                  </span>
                  <p className="min-w-0 text-sm font-semibold leading-5 text-ink">{item.project_name}</p>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted">{item.why_relevant}</p>
                <ul className="mt-2 space-y-1 text-sm leading-6 text-ink">
                  {item.deliverables.map((deliverable) => (
                    <li key={deliverable}>• {deliverable}</li>
                  ))}
                </ul>
                <p className="mt-2 text-sm leading-6 text-mint">{item.resume_value}</p>
              </div>
            ))
          ) : (
            <EmptyState>当前周期不一定适合新增项目。</EmptyState>
          )}
        </Panel>

        <Panel title="每日计划" icon={<CheckSquare className="h-4 w-4" />}>
          {action.daily_plan.length ? (
            action.daily_plan.map((item, index) => (
              <div key={index} className="rounded-md border border-line bg-surface p-3">
                <div className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white text-xs font-semibold text-brand">
                    {index + 1}
                  </span>
                  <p className="min-w-0 text-sm font-semibold leading-5 text-ink">{item.day}</p>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted">{item.task}</p>
                <p className="mt-2 text-sm leading-6 text-ink">产出：{item.output}</p>
              </div>
            ))
          ) : (
            <EmptyState>暂无每日计划。</EmptyState>
          )}
        </Panel>
      </div>
    </Card>
  );
}

function Panel({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) {
  return (
    <div className="rounded-lg border border-line bg-white p-3">
      <h3 className="flex items-center gap-2 border-b border-line pb-3 text-sm font-semibold text-ink">
        <span className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-50 text-brand">{icon}</span>
        <span>{title}</span>
      </h3>
      <div className="mt-3 grid gap-3">{children}</div>
    </div>
  );
}
