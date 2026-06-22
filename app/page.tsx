"use client";

import { useEffect, useRef, useState } from "react";
import { FeedbackButtons } from "@/components/FeedbackButtons";
import { HistoryPanel } from "@/components/HistoryPanel";
import { InputForm } from "@/components/InputForm";
import { LoadingSteps } from "@/components/LoadingSteps";
import { ResultSection } from "@/components/results/ResultSection";
import { clearHistory, readHistory, saveHistoryRecord } from "@/lib/storage";
import type { AnalysisResult, AnalyzeFormData, HistoryRecord } from "@/lib/types";

const initialForm: AnalyzeFormData = {
  jd: "",
  resume: "",
  status: "",
  timeline: "",
  direction: ""
};

export default function Home() {
  const formRef = useRef<HTMLDivElement | null>(null);
  const resultRef = useRef<HTMLDivElement | null>(null);
  const [form, setForm] = useState<AnalyzeFormData>(initialForm);
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [activeRecord, setActiveRecord] = useState<HistoryRecord | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorType, setErrorType] = useState<"validation" | "service" | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const records = readHistory();
      setHistory(records);
      if (records[0]) {
        setActiveRecord(records[0]);
        setResult(records[0].result);
        setForm(records[0].form);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const validate = () => {
    if (!form.jd.trim()) return "请先填写目标岗位 JD。";
    if (!form.status) return "请选择当前求职状态。";
    if (!form.timeline) return "请选择准备周期。";
    if (form.status === "我已有完整简历" && !form.resume.trim()) return "请上传 PDF 简历，或在解析结果文本框中粘贴简历文本。";
    return null;
  };

  const handleSubmit = async () => {
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      setErrorType("validation");
      return;
    }

    setError(null);
    setErrorType(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jdText: form.jd,
          resumeText: form.resume,
          currentStatus: form.status,
          preparationPeriod: form.timeline,
          targetRole: form.direction,
          ...form
        })
      });

      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.error ?? "分析失败，请稍后重试。");
      }

      const analysis = payload.result as AnalysisResult;
      const record = saveHistoryRecord(form, analysis);
      const records = readHistory();
      setResult(analysis);
      setActiveRecord(record);
      setHistory(records);
      window.setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    } catch (err) {
      setError(err instanceof Error ? err.message : "分析失败，请稍后重试。");
      setErrorType("service");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectHistory = (record: HistoryRecord) => {
    setActiveRecord(record);
    setResult(record.result);
    setForm(record.form);
    setError(null);
    setErrorType(null);
    window.setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const handleClearHistory = () => {
    clearHistory();
    setHistory([]);
    setActiveRecord(null);
  };

  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <div ref={formRef}>
            <InputForm
              value={form}
              error={error}
              errorType={errorType}
              disabled={isLoading}
              onChange={setForm}
              onSubmit={handleSubmit}
              onRetry={handleSubmit}
            />
          </div>
          {isLoading ? <LoadingSteps /> : null}
          {result && !isLoading ? (
            <div ref={resultRef} className="scroll-mt-6 space-y-6">
              <ResultSection
                result={result}
                timeline={activeRecord?.form.timeline || form.timeline || "未指定"}
                onBackToForm={() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
                onReanalyze={handleSubmit}
                isReanalyzing={isLoading}
              />
              <FeedbackButtons
                key={activeRecord?.id ?? "new-analysis"}
                recordId={activeRecord?.id ?? null}
                initialFeedback={activeRecord?.feedback ?? []}
              />
            </div>
          ) : null}
        </div>
        <div className="lg:sticky lg:top-6 lg:self-start">
          <HistoryPanel
            records={history}
            activeId={activeRecord?.id ?? null}
            onSelect={handleSelectHistory}
            onClear={handleClearHistory}
          />
        </div>
      </div>
    </main>
  );
}
