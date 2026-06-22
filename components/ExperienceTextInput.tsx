"use client";

export function ExperienceTextInput({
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
      <span className="text-sm font-medium text-ink">用户简历或真实经历</span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        rows={7}
        placeholder="可粘贴简历，也可以写项目、课程、社团、实习、竞赛等真实经历。留空时会进入补强建议逻辑。"
        className="mt-2 w-full resize-y rounded-md border border-line bg-white px-3 py-3 text-sm leading-6 outline-none transition focus:border-brand focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50"
      />
      <div className="mt-2 flex flex-col gap-1 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>
          {length ? "系统只会基于这些真实经历做匹配和表达优化。" : "留空会进入补强建议逻辑，不会编造简历经历。"}
        </span>
        <span>{length} 字</span>
      </div>
    </label>
  );
}
