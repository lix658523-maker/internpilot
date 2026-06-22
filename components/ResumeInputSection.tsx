"use client";

import { BackgroundInfoInput } from "@/components/BackgroundInfoInput";
import { ExperienceTextInput } from "@/components/ExperienceTextInput";
import { PdfResumeUploader } from "@/components/PdfResumeUploader";
import type { JobStatus } from "@/lib/types";

export function ResumeInputSection({
  status,
  value,
  disabled,
  onChange
}: {
  status: JobStatus | "";
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
}) {
  if (status === "我已有完整简历") {
    return <PdfResumeUploader value={value} disabled={disabled} onChange={onChange} />;
  }

  if (status === "我几乎没有相关经历，想知道怎么补强") {
    return <BackgroundInfoInput value={value} disabled={disabled} onChange={onChange} />;
  }

  return <ExperienceTextInput value={value} disabled={disabled} onChange={onChange} />;
}
