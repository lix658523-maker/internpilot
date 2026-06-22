"use client";

import { Check, ThumbsDown, ThumbsUp } from "lucide-react";
import { useState } from "react";
import { saveFeedback } from "@/lib/storage";

const feedbackOptions = [
  { label: "本次分析有帮助", icon: ThumbsUp },
  { label: "本次分析不够准确", icon: ThumbsDown },
  { label: "我采纳了简历建议", icon: Check },
  { label: "我采纳了补强计划", icon: Check }
];

export function FeedbackButtons({
  recordId,
  initialFeedback
}: {
  recordId: string | null;
  initialFeedback: string[];
}) {
  const [selected, setSelected] = useState(initialFeedback);

  if (!recordId) return null;

  return (
    <div className="rounded-lg border border-line bg-panel p-5 shadow-soft">
      <h2 className="text-sm font-semibold text-ink">反馈</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {feedbackOptions.map(({ label, icon: Icon }) => {
          const active = selected.includes(label);
          return (
            <button
              key={label}
              type="button"
              onClick={() => setSelected(saveFeedback(recordId, label))}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm transition ${
                active
                  ? "border-brand bg-blue-50 text-brand"
                  : "border-line bg-white text-muted hover:border-brand hover:text-brand"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
