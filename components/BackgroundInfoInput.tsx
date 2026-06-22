"use client";

export function BackgroundInfoInput({
  value,
  disabled,
  onChange
}: {
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
}) {
  const length = value.trim().length;

  return (
    <label className="block">
      <span className="text-sm font-medium text-ink">补充背景信息</span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        rows={5}
        placeholder="选填：专业、年级、目标岗位方向、已学课程、可投入时间等。系统会重点给出补强建议，不会生成虚假简历经历。"
        className="mt-2 w-full resize-y rounded-md border border-line bg-white px-3 py-3 text-sm leading-6 outline-none transition focus:border-brand focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50"
      />
      <div className="mt-2 flex flex-col gap-1 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>没有相关经历也可以分析，结果会更偏学习路径、项目建议和面试准备。</span>
        <span>{length} 字</span>
      </div>
    </label>
  );
}
