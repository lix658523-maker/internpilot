import { BriefcaseBusiness } from "lucide-react";
import { Card, SectionTitle } from "@/components/ui";
import type { JobProfile } from "@/lib/types";

export function JobProfileCard({ profile }: { profile: JobProfile }) {
  const items = [
    ["岗位名称", profile.role_title],
    ["岗位类型", profile.role_type],
    ["业务方向", profile.business_area],
    ["投递难度", profile.difficulty],
    ["适合人群", profile.suitable_candidate]
  ];

  return (
    <Card>
      <SectionTitle title="岗位画像" />
      <div className="grid gap-3 p-5 sm:grid-cols-2">
        {items.map(([label, value]) => (
          <div key={label} className="rounded-md border border-line bg-surface p-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-muted">
              <BriefcaseBusiness className="h-3.5 w-3.5" />
              {label}
            </div>
            <p className="text-sm leading-6 text-ink">{value || "暂无明确判断"}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
