"use client";

import { CheckCircle2, FileText, Loader2, UploadCloud, XCircle } from "lucide-react";
import { useRef, useState } from "react";

const MAX_FILE_SIZE = 4 * 1024 * 1024;

type ParseStatus = "idle" | "parsing" | "success" | "error";

export function PdfResumeUploader({
  value,
  disabled,
  onChange
}: {
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [fileName, setFileName] = useState("");
  const [status, setStatus] = useState<ParseStatus>(value.trim() ? "success" : "idle");
  const [message, setMessage] = useState(value.trim() ? "解析成功，可以继续分析。" : "等待上传 PDF 简历。");

  const parseFile = async (file: File) => {
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setStatus("error");
      setMessage("仅支持上传 PDF 文件。");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setStatus("error");
      setMessage("PDF 文件过大，请上传 4MB 以内的简历。");
      return;
    }

    setFileName(file.name);
    setStatus("parsing");
    setMessage("正在解析 PDF 文本……");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/parse-resume", {
        method: "POST",
        body: formData
      });
      const responseText = await response.text();
      const payload = parseJsonResponse(responseText);

      if (!response.ok) {
        throw new Error(payload.error ?? "PDF 解析失败，请尝试复制简历文本到输入框。");
      }

      onChange(payload.resumeText ?? "");
      setStatus("success");
      setMessage("解析成功，可以继续分析。你也可以先检查并编辑下面的文本。");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "PDF 解析失败，请尝试复制简历文本到输入框。");
      onChange("");
    }
  };

  const statusIcon =
    status === "parsing" ? (
      <Loader2 className="h-4 w-4 animate-spin text-brand" />
    ) : status === "success" ? (
      <CheckCircle2 className="h-4 w-4 text-mint" />
    ) : status === "error" ? (
      <XCircle className="h-4 w-4 text-red-600" />
    ) : (
      <UploadCloud className="h-4 w-4 text-muted" />
    );

  return (
    <div>
      <span className="text-sm font-medium text-ink">上传 PDF 简历 *</span>
      <div
        className={`mt-2 rounded-lg border border-dashed p-5 transition ${
          status === "error"
            ? "border-red-300 bg-red-50"
            : status === "success"
              ? "border-emerald-300 bg-emerald-50"
              : "border-line bg-surface"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          disabled={disabled || status === "parsing"}
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void parseFile(file);
            event.target.value = "";
          }}
        />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white text-brand">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">{fileName || "选择一份 PDF 简历"}</p>
              <p className="mt-1 text-sm leading-6 text-muted">支持 PDF，文件大小不超过 4MB；扫描版 PDF 暂不支持 OCR。</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={disabled || status === "parsing"}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <UploadCloud className="h-4 w-4" />
            {status === "parsing" ? "解析中" : "上传 PDF"}
          </button>
        </div>
        <div className="mt-4 flex items-center gap-2 text-sm">
          {statusIcon}
          <span className={status === "error" ? "text-red-700" : "text-muted"}>{message}</span>
        </div>
      </div>

      <label className="mt-4 block">
        <span className="text-sm font-medium text-ink">解析出的简历文本，可编辑</span>
        <textarea
          value={value}
          onChange={(event) => {
            onChange(event.target.value);
            if (event.target.value.trim()) {
              setStatus("success");
              setMessage("已更新简历文本，可以继续分析。");
            }
          }}
          disabled={disabled || status === "parsing"}
          rows={8}
          placeholder="上传 PDF 后会自动填入解析文本。若解析失败，可直接在这里粘贴简历文本。"
          className="mt-2 w-full resize-y rounded-md border border-line bg-white px-3 py-3 text-sm leading-6 outline-none transition focus:border-brand focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50"
        />
        <div className="mt-2 flex flex-col gap-1 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>开始分析时会把这里的文本作为真实简历内容提交。</span>
          <span>{value.trim().length} 字</span>
        </div>
      </label>
    </div>
  );
}

function parseJsonResponse(text: string): { resumeText?: string; error?: string } {
  try {
    return JSON.parse(text) as { resumeText?: string; error?: string };
  } catch {
    return { error: "PDF 解析服务返回异常，请稍后重试，或直接复制简历文本到下方输入框。" };
  }
}
