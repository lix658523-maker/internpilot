"use client";

import { CheckCircle2, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

const steps = [
  "正在解析岗位 JD……",
  "正在识别岗位核心能力……",
  "正在匹配你的真实经历……",
  "正在生成 Gap 分析……",
  "正在生成投递准备方案……",
  "正在生成模拟面试题……"
];

export function LoadingSteps() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => Math.min(current + 1, steps.length - 1));
    }, 1100);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="rounded-lg border border-line bg-panel p-5 shadow-soft">
      <div className="flex items-center gap-3">
        <Loader2 className="h-5 w-5 animate-spin text-brand" />
        <div>
          <h2 className="text-base font-semibold text-ink">InternPilot 正在生成分析结果</h2>
          <p className="mt-1 text-sm leading-6 text-muted">
            模型正在读取 JD 和你的经历，通常需要几十秒；请保持页面打开。
          </p>
        </div>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step, index) => {
          const done = index < active;
          const current = index === active;
          return (
            <div
              key={step}
              className={`flex items-center gap-3 rounded-md border px-3 py-3 text-sm ${
                current
                  ? "border-brand bg-blue-50 text-ink ring-4 ring-blue-100"
                  : done
                    ? "border-blue-200 bg-blue-50 text-ink"
                    : "border-line bg-surface text-muted"
              }`}
            >
              {done ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-mint" />
              ) : (
                <span
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${current ? "bg-brand" : "bg-slate-300"}`}
                />
              )}
              <span className={current ? "font-semibold" : ""}>
                {current ? "当前：" : ""}
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
