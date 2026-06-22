import { BadgeCheck, Route } from "lucide-react";
import { Card, SectionTitle } from "@/components/ui";
import type { ApplicationDecision as ApplicationDecisionType } from "@/lib/types";

const tones = {
  强烈建议投递: "border-mint bg-emerald-50 text-emerald-800",
  建议投递但需补强: "border-amber-300 bg-amber-50 text-amber-800",
  暂缓投递: "border-red-300 bg-red-50 text-red-800"
};

export function ApplicationDecision({ decision }: { decision: ApplicationDecisionType }) {
  return (
    <Card>
      <SectionTitle title="投递建议" />
      <div className="p-5">
        <div className={`rounded-lg border p-5 ${tones[decision.recommendation]}`}>
          <div className="flex items-center gap-3">
            <BadgeCheck className="h-5 w-5" />
            <h3 className="text-xl font-semibold tracking-normal">{decision.recommendation}</h3>
          </div>
          <p className="mt-3 text-sm leading-6">{decision.reason}</p>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="rounded-md border border-line bg-surface p-4">
            <p className="text-sm font-semibold text-ink">风险点</p>
            <ul className="mt-2 space-y-2 text-sm leading-6 text-muted">
              {(decision.risk_points.length ? decision.risk_points : ["暂无明显风险点"]).map((risk, index) => (
                <li key={index}>• {risk}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-md border border-line bg-surface p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Route className="h-4 w-4 text-brand" />
              下一步
            </div>
            <p className="mt-2 text-sm leading-6 text-muted">{decision.next_step}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
