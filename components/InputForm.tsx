"use client";

import { AlertCircle, RefreshCw, Sparkles, Wand2 } from "lucide-react";
import { ResumeInputSection } from "@/components/ResumeInputSection";
import { directions, exampleFormData } from "@/lib/exampleData";
import type { AnalyzeFormData, JobStatus, PrepTimeline } from "@/lib/types";

const statuses: JobStatus[] = [
  "我已有完整简历",
  "我有一些经历，但还没整理成简历",
  "我几乎没有相关经历，想知道怎么补强"
];

const timelines: PrepTimeline[] = ["24 小时内", "3 天内", "7 天内", "14 天内", "30 天内"];

export function InputForm({
  value,
  error,
  errorType,
  disabled,
  onChange,
  onSubmit,
  onRetry
}: {
  value: AnalyzeFormData;
  error: string | null;
  errorType: "validation" | "service" | null;
  disabled: boolean;
  onChange: (value: AnalyzeFormData) => void;
  onSubmit: () => void;
  onRetry: () => void;
}) {
  const setField = <K extends keyof AnalyzeFormData>(key: K, fieldValue: AnalyzeFormData[K]) => {
    onChange({ ...value, [key]: fieldValue });
  };
  const jdLength = value.jd.trim().length;
  const hasShortJd = jdLength > 0 && jdLength < 80;
  const setStatus = (next: JobStatus) => {
    onChange({ ...value, status: next, resume: next === value.status ? value.resume : "" });
  };

  return (
    <div className="rounded-lg border border-line bg-panel shadow-soft">
      <div className="border-b border-line px-5 py-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-normal text-ink sm:text-4xl">InternPilot</h1>
            <p className="mt-2 text-base text-muted">把 JD 转化为你的实习投递准备方案</p>
          </div>
          <button
            type="button"
            onClick={() => onChange(exampleFormData)}
            disabled={disabled}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-white px-4 py-2 text-sm font-medium text-ink transition hover:border-brand hover:text-brand"
          >
            <Wand2 className="h-4 w-4" />
            一键填入示例
          </button>
        </div>
      </div>

      <form
        className="space-y-6 px-5 py-5"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <label className="block">
          <span className="text-sm font-medium text-ink">目标岗位 JD *</span>
          <textarea
            value={value.jd}
            onChange={(event) => setField("jd", event.target.value)}
            disabled={disabled}
            rows={9}
            placeholder="粘贴岗位职责、任职要求、加分项等完整 JD..."
            className="mt-2 w-full resize-y rounded-md border border-line bg-white px-3 py-3 text-sm leading-6 outline-none transition focus:border-brand focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50"
          />
          <div className="mt-2 flex flex-col gap-1 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
            <span>{hasShortJd ? "JD 内容偏短，补充职责、要求和加分项后分析会更准。" : "建议粘贴完整 JD，能力拆解会更具体。"}</span>
            <span>{jdLength} 字</span>
          </div>
        </label>

        <div className="grid gap-6 lg:grid-cols-2">
          <ChoiceGroup
            title="当前求职状态 *"
            options={statuses}
            selected={value.status}
            disabled={disabled}
            onSelect={(next) => setStatus(next as JobStatus)}
          />
          <ChoiceGroup
            title="准备周期 *"
            options={timelines}
            selected={value.timeline}
            disabled={disabled}
            onSelect={(next) => setField("timeline", next as PrepTimeline)}
          />
        </div>

        {value.status ? (
          <ResumeInputSection
            status={value.status}
            value={value.resume}
            disabled={disabled}
            onChange={(next) => setField("resume", next)}
          />
        ) : (
          <div className="rounded-md border border-dashed border-line bg-surface p-4 text-sm text-muted">
            请选择当前求职状态，系统会展示对应的简历上传、经历填写或补强背景输入方式。
          </div>
        )}

        <div>
          <span className="text-sm font-medium text-ink">目标岗位方向</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {directions.map((direction) => (
              <button
                key={direction}
                type="button"
                onClick={() => setField("direction", direction)}
                disabled={disabled}
                className={`rounded-full border px-3 py-1.5 text-sm transition ${
                  value.direction === direction
                    ? "border-brand bg-blue-50 text-brand"
                    : "border-line bg-white text-muted hover:border-brand hover:text-brand"
                }`}
              >
                {direction}
              </button>
            ))}
          </div>
        </div>

        {error ? (
          <div
            className={`rounded-md border px-3 py-3 text-sm ${
              errorType === "service"
                ? "border-amber-200 bg-amber-50 text-amber-800"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            <div className="flex items-start gap-2">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <p className="font-medium">{errorType === "service" ? "模型服务暂时不可用" : "请补全必要信息"}</p>
                <p className="mt-1 leading-6">{error}</p>
                {errorType === "service" ? (
                  <p className="mt-1 leading-6">
                    可以检查 OPENAI_BASE_URL、网络代理、API Key 和模型名，确认后直接重新分析。
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            disabled={disabled}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 sm:w-auto"
          >
            <Sparkles className="h-4 w-4" />
            {disabled ? "正在生成分析结果" : "开始分析"}
          </button>
          {errorType === "service" ? (
            <button
              type="button"
              onClick={onRetry}
              disabled={disabled}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              <RefreshCw className="h-4 w-4" />
              重新分析
            </button>
          ) : null}
        </div>
      </form>
    </div>
  );
}

function ChoiceGroup({
  title,
  options,
  selected,
  disabled,
  onSelect
}: {
  title: string;
  options: string[];
  selected: string;
  disabled: boolean;
  onSelect: (value: string) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-medium text-ink">{title}</legend>
      <div className="mt-2 grid gap-2">
        {options.map((option) => (
          <label
            key={option}
            className={`flex cursor-pointer items-center gap-3 rounded-md border px-3 py-2.5 text-sm transition ${
              selected === option
                ? "border-brand bg-blue-50 text-ink"
                : "border-line bg-white text-muted hover:border-slate-300"
            } ${disabled ? "cursor-not-allowed opacity-60" : ""}`}
          >
            <input
              type="radio"
              checked={selected === option}
              disabled={disabled}
              onChange={() => onSelect(option)}
              className="h-4 w-4 accent-brand"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
