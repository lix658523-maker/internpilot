import { ArrowUp, RefreshCw, ShieldCheck } from "lucide-react";
import { ActionPackage } from "@/components/results/ActionPackage";
import { ApplicationDecision } from "@/components/results/ApplicationDecision";
import { CapabilityBreakdown } from "@/components/results/CapabilityBreakdown";
import { ExperienceMatch } from "@/components/results/ExperienceMatch";
import { GapAnalysis } from "@/components/results/GapAnalysis";
import { JobProfileCard } from "@/components/results/JobProfileCard";
import { MockInterview } from "@/components/results/MockInterview";
import { ResumeTailoring } from "@/components/results/ResumeTailoring";
import { Card, SectionTitle } from "@/components/ui";
import type { AnalysisResult } from "@/lib/types";

export function ResultSection({
  result,
  timeline,
  onBackToForm,
  onReanalyze,
  isReanalyzing
}: {
  result: AnalysisResult;
  timeline: string;
  onBackToForm: () => void;
  onReanalyze: () => void;
  isReanalyzing: boolean;
}) {
  const highGapCount = result.gap_analysis.filter((gap) => gap.priority === "高").length;

  return (
    <div className="space-y-5">
      <Card className="p-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-normal text-muted">分析结果总览</p>
            <h2 className="mt-1 text-xl font-semibold tracking-normal text-ink">
              {result.job_profile.role_title || "未命名岗位"}
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 xl:min-w-[520px]">
            <SummaryItem label="投递建议" value={result.application_decision.recommendation} strong />
            <SummaryItem label="高优先级 Gap" value={`${highGapCount} 个`} />
            <SummaryItem label="准备周期" value={timeline} />
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onBackToForm}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-white px-4 py-2 text-sm font-medium text-ink transition hover:border-brand hover:text-brand"
          >
            <ArrowUp className="h-4 w-4" />
            回到表单修改
          </button>
          <button
            type="button"
            onClick={onReanalyze}
            disabled={isReanalyzing}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <RefreshCw className="h-4 w-4" />
            重新分析当前内容
          </button>
        </div>
      </Card>
      <ApplicationDecision decision={result.application_decision} />
      <JobProfileCard profile={result.job_profile} />
      <CapabilityBreakdown items={result.capability_breakdown} />
      <ExperienceMatch match={result.experience_match} />
      <GapAnalysis items={result.gap_analysis} />
      <ActionPackage action={result.action_package} />
      <ResumeTailoring tailoring={result.resume_tailoring} />
      <MockInterview items={result.mock_interview} />
      <Card>
        <SectionTitle title="真实性提醒" />
        <div className="flex gap-3 p-5">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-mint" />
          <p className="text-sm leading-6 text-ink">{result.authenticity_reminder}</p>
        </div>
      </Card>
    </div>
  );
}

function SummaryItem({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="rounded-md border border-line bg-surface px-3 py-2">
      <p className="text-xs text-muted">{label}</p>
      <p className={`mt-1 text-sm font-semibold ${strong ? "text-brand" : "text-ink"}`}>{value}</p>
    </div>
  );
}
