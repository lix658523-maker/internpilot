"use client";

import { Clock3, Trash2 } from "lucide-react";
import type { HistoryRecord } from "@/lib/types";

export function HistoryPanel({
  records,
  activeId,
  onSelect,
  onClear
}: {
  records: HistoryRecord[];
  activeId: string | null;
  onSelect: (record: HistoryRecord) => void;
  onClear: () => void;
}) {
  return (
    <aside className="rounded-lg border border-line bg-panel shadow-soft">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-4">
        <div>
          <h2 className="text-sm font-semibold text-ink">历史记录</h2>
          <p className="mt-1 text-xs text-muted">保存在当前浏览器 localStorage</p>
        </div>
        <button
          type="button"
          onClick={onClear}
          disabled={!records.length}
          title="清空历史记录"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-muted transition hover:border-red-300 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="max-h-[720px] space-y-2 overflow-y-auto p-3">
        {records.length ? (
          records.map((record) => (
            <button
              key={record.id}
              type="button"
              onClick={() => onSelect(record)}
              className={`w-full rounded-md border p-3 text-left transition ${
                activeId === record.id
                  ? "border-brand bg-blue-50"
                  : "border-line bg-white hover:border-slate-300 hover:bg-surface"
              }`}
            >
              <p className="line-clamp-1 text-sm font-semibold text-ink">
                {record.result.job_profile.role_title || record.form.direction || "未命名岗位"}
              </p>
              <div className="mt-2 flex items-center gap-1.5 text-xs text-muted">
                <Clock3 className="h-3.5 w-3.5" />
                {new Date(record.createdAt).toLocaleString("zh-CN")}
              </div>
              <p className="mt-2 rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-brand">
                {record.result.application_decision.recommendation}
              </p>
            </button>
          ))
        ) : (
          <p className="rounded-md border border-dashed border-line bg-surface p-4 text-sm leading-6 text-muted">
            完成一次分析后，会在这里看到岗位名称、分析时间和投递建议。
          </p>
        )}
      </div>
    </aside>
  );
}
