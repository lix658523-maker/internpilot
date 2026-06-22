import type { AnalysisResult, AnalyzeFormData, HistoryRecord } from "@/lib/types";

const HISTORY_KEY = "internpilot.history.v1";
const FEEDBACK_KEY = "internpilot.feedback.v1";

export function readHistory(): HistoryRecord[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    return raw ? (JSON.parse(raw) as HistoryRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveHistoryRecord(form: AnalyzeFormData, result: AnalysisResult): HistoryRecord {
  const record: HistoryRecord = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    form,
    result,
    feedback: []
  };
  const next = [record, ...readHistory()].slice(0, 20);
  window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  return record;
}

export function replaceHistory(records: HistoryRecord[]) {
  window.localStorage.setItem(HISTORY_KEY, JSON.stringify(records));
}

export function clearHistory() {
  window.localStorage.removeItem(HISTORY_KEY);
}

export function saveFeedback(recordId: string, label: string) {
  const rawFeedback = window.localStorage.getItem(FEEDBACK_KEY);
  const feedback = rawFeedback ? (JSON.parse(rawFeedback) as Record<string, string[]>) : {};
  const current = new Set(feedback[recordId] ?? []);
  current.has(label) ? current.delete(label) : current.add(label);
  feedback[recordId] = Array.from(current);
  window.localStorage.setItem(FEEDBACK_KEY, JSON.stringify(feedback));

  const history = readHistory().map((record) =>
    record.id === recordId ? { ...record, feedback: feedback[recordId] } : record
  );
  replaceHistory(history);
  return feedback[recordId];
}
