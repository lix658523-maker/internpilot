import { NextResponse } from "next/server";
import type { AnalysisResult, AnalyzeApiRequest, AnalyzeFormData } from "@/lib/types";

export const runtime = "nodejs";

const defaultResult: AnalysisResult = {
  job_profile: {
    role_title: "",
    role_type: "",
    business_area: "",
    difficulty: "",
    suitable_candidate: ""
  },
  capability_breakdown: [],
  experience_match: {
    matched_points: [],
    unmatched_or_weak_points: []
  },
  gap_analysis: [],
  application_decision: {
    recommendation: "建议投递但需补强",
    reason: "",
    risk_points: [],
    next_step: ""
  },
  action_package: {
    learning_resources: [],
    project_boosting_suggestions: [],
    daily_plan: []
  },
  resume_tailoring: {
    principle: "Only optimize real experiences. Do not fabricate experiences.",
    rewrite_suggestions: [],
    missing_experience_warning: []
  },
  mock_interview: [],
  authenticity_reminder: "请仅基于真实经历优化表达，不要编造实习、项目、数据或成果。"
};

export async function POST(request: Request) {
  try {
    const body = normalizeAnalyzeRequest((await request.json()) as AnalyzeApiRequest);
    const validationError = validateRequest(body);
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "缺少 OPENAI_API_KEY，请先在环境变量中配置。" }, { status: 500 });
    }

    const baseUrl = process.env.OPENAI_BASE_URL ?? "https://api.openai.com/v1";
    const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      signal: controller.signal,
      body: JSON.stringify({
        model,
        temperature: 0.35,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: buildSystemPrompt() },
          { role: "user", content: buildUserPrompt(body) }
        ]
      })
    }).finally(() => {
      clearTimeout(timeout);
    });

    const payload = await response.json();
    if (!response.ok) {
      const message = payload?.error?.message ?? "LLM 服务调用失败，请检查模型配置或稍后重试。";
      return NextResponse.json({ error: message }, { status: response.status });
    }

    const rawContent = payload?.choices?.[0]?.message?.content;
    if (!rawContent || typeof rawContent !== "string") {
      return NextResponse.json({ error: "模型没有返回可解析内容，请重试。" }, { status: 502 });
    }

    const result = parseAnalysisResult(rawContent);
    if (!result) {
      return NextResponse.json({ error: "模型返回的 JSON 解析失败，请重试或更换模型。" }, { status: 502 });
    }

    return NextResponse.json({ result });
  } catch (error) {
    const message =
      error instanceof Error && (error.name === "AbortError" || error.message === "fetch failed")
        ? "模型服务连接失败。请检查当前网络是否能访问 OPENAI_BASE_URL，或配置可用的 OpenAI 兼容 API 地址。"
        : error instanceof Error
          ? error.message
          : "服务器分析失败，请稍后重试。";

    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}

function normalizeAnalyzeRequest(body: AnalyzeApiRequest): AnalyzeFormData {
  return {
    jd: body.jdText ?? body.jd ?? "",
    resume: body.resumeText ?? body.resume ?? "",
    status: body.currentStatus ?? body.status ?? "",
    timeline: body.preparationPeriod ?? body.timeline ?? "",
    direction: body.targetRole ?? body.direction ?? ""
  };
}

function validateRequest(body: AnalyzeFormData) {
  if (!body?.jd?.trim()) return "请填写目标岗位 JD。";
  if (!body?.status) return "请选择当前求职状态。";
  if (!body?.timeline) return "请选择准备周期。";
  if (body.status === "我已有完整简历" && !body.resume.trim()) return "请上传 PDF 简历，或粘贴解析后的简历文本。";
  return null;
}

function buildSystemPrompt() {
  return `你是 InternPilot，一个面向大学生和研究生的 AI 实习投递决策助手。

你的定位不是自动编造简历工具，而是基于真实经历的岗位匹配与表达优化工具。

必须严格遵守：
1. 所有简历改写必须基于用户输入的真实经历。
2. 如果用户没有提供相关经历，不能编造经历，只能输出建议补强、经历收集问题和可执行准备任务。
3. 输出要具体，不能泛泛而谈。
4. 每个判断都尽量引用 JD 或用户经历作为依据。
5. 根据准备周期生成不同强度计划：
   - 24 小时内：重点做简历表达优化、自我介绍、面试追问；
   - 3 天内：重点做简历优化、岗位理解、轻量补强；
   - 7 天内：可以安排小型项目、竞品分析、原型或作品集；
   - 14 天内：可以安排系统学习和项目完善；
   - 30 天内：可以安排完整能力提升计划。
6. 输出语言必须是中文。
7. 输出必须是合法 JSON，不要 Markdown，不要解释 JSON 之外的内容。
8. risk_points、deliverables、missing_experience_warning 必须是字符串数组。
9. priority、confidence 只能使用“高”“中”“低”。
10. application_decision.recommendation 只能是“强烈建议投递”“建议投递但需补强”“暂缓投递”。

请根据 currentStatus 使用不同分析策略：
- 如果 currentStatus 是“我已有完整简历”：用户经历来自 PDF 解析出的真实简历文本。必须基于原始简历内容做 JD 匹配，简历改写只能改写原文中已经存在的经历、项目、技能或成果，不允许新增不存在的经历。
- 如果 currentStatus 是“我有一些经历，但还没整理成简历”：把用户输入的零散经历提炼为可写入简历的素材，给出表达优化建议；不要把用户没有说过的经历写成事实。
- 如果 currentStatus 是“我几乎没有相关经历，想知道怎么补强”：不要生成简历改写内容，resume_tailoring.rewrite_suggestions 必须为空数组；重点输出能力 Gap、学习资料、项目补强建议、准备计划和模拟面试题；authenticity_reminder 必须明确提示“当前缺少可直接写入简历的真实经历”。

请严格返回以下 JSON 结构：
{
  "job_profile": {
    "role_title": "",
    "role_type": "",
    "business_area": "",
    "difficulty": "",
    "suitable_candidate": ""
  },
  "capability_breakdown": [
    {
      "capability": "",
      "jd_evidence": "",
      "real_meaning": "",
      "priority": "高/中/低"
    }
  ],
  "experience_match": {
    "matched_points": [
      {
        "user_experience": "",
        "matched_capability": "",
        "reason": "",
        "confidence": "高/中/低"
      }
    ],
    "unmatched_or_weak_points": [
      {
        "capability": "",
        "reason": "",
        "suggestion": ""
      }
    ]
  },
  "gap_analysis": [
    {
      "gap": "",
      "impact": "",
      "priority": "高/中/低",
      "can_be_improved_short_term": true
    }
  ],
  "application_decision": {
    "recommendation": "强烈建议投递/建议投递但需补强/暂缓投递",
    "reason": "",
    "risk_points": [],
    "next_step": ""
  },
  "action_package": {
    "learning_resources": [
      {
        "topic": "",
        "why_needed": "",
        "recommended_resource_type": "",
        "task": ""
      }
    ],
    "project_boosting_suggestions": [
      {
        "project_name": "",
        "why_relevant": "",
        "deliverables": [],
        "resume_value": ""
      }
    ],
    "daily_plan": [
      {
        "day": "",
        "task": "",
        "output": ""
      }
    ]
  },
  "resume_tailoring": {
    "principle": "Only optimize real experiences. Do not fabricate experiences.",
    "rewrite_suggestions": [
      {
        "original_experience": "",
        "jd_targeted_version": "",
        "why_better": ""
      }
    ],
    "missing_experience_warning": []
  },
  "mock_interview": [
    {
      "question": "",
      "type": "岗位理解/简历深挖/产品能力/行为面试",
      "why_asked": "",
      "answer_framework": ""
    }
  ],
  "authenticity_reminder": ""
}`;
}

function buildUserPrompt(body: AnalyzeFormData) {
  const resume = buildResumeContext(body);

  return `请基于以下信息生成 InternPilot 分析结果：

目标岗位方向：${body.direction || "未指定"}
当前求职状态：${body.status}
准备周期：${body.timeline}

目标岗位 JD：
${body.jd.trim()}

用户简历或真实经历：
${resume}`;
}

function buildResumeContext(body: AnalyzeFormData) {
  if (body.resume.trim()) return body.resume.trim();

  if (body.status === "我几乎没有相关经历，想知道怎么补强") {
    return "用户表示几乎没有相关经历，且未提供补充背景信息。请不要生成简历改写内容，重点给出补强路径、项目建议、准备计划和模拟面试题。";
  }

  if (body.status === "我有一些经历，但还没整理成简历") {
    return "用户未填写零散经历。请进入经历收集/补强建议逻辑，不要编造任何已发生经历。";
  }

  return "用户未提供可分析的简历文本。请不要编造经历。";
}

function parseAnalysisResult(raw: string): AnalysisResult | null {
  try {
    const cleaned = raw
      .trim()
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "");
    const parsed = JSON.parse(cleaned) as Partial<AnalysisResult>;
    return {
      ...defaultResult,
      ...parsed,
      job_profile: { ...defaultResult.job_profile, ...parsed.job_profile },
      capability_breakdown: Array.isArray(parsed.capability_breakdown) ? parsed.capability_breakdown : [],
      experience_match: { ...defaultResult.experience_match, ...parsed.experience_match },
      gap_analysis: Array.isArray(parsed.gap_analysis) ? parsed.gap_analysis : [],
      application_decision: { ...defaultResult.application_decision, ...parsed.application_decision },
      action_package: { ...defaultResult.action_package, ...parsed.action_package },
      resume_tailoring: { ...defaultResult.resume_tailoring, ...parsed.resume_tailoring },
      mock_interview: Array.isArray(parsed.mock_interview) ? parsed.mock_interview : []
    };
  } catch {
    return null;
  }
}
