export type JobStatus =
  | "我已有完整简历"
  | "我有一些经历，但还没整理成简历"
  | "我几乎没有相关经历，想知道怎么补强";

export type PrepTimeline = "24 小时内" | "3 天内" | "7 天内" | "14 天内" | "30 天内";

export type Priority = "高" | "中" | "低";

export type ApplicationRecommendation = "强烈建议投递" | "建议投递但需补强" | "暂缓投递";

export interface AnalyzeFormData {
  jd: string;
  resume: string;
  status: JobStatus | "";
  timeline: PrepTimeline | "";
  direction: string;
}

export interface AnalyzeApiRequest {
  jdText?: string;
  resumeText?: string;
  currentStatus?: JobStatus | "";
  preparationPeriod?: PrepTimeline | "";
  targetRole?: string;
  jd?: string;
  resume?: string;
  status?: JobStatus | "";
  timeline?: PrepTimeline | "";
  direction?: string;
}

export interface JobProfile {
  role_title: string;
  role_type: string;
  business_area: string;
  difficulty: string;
  suitable_candidate: string;
}

export interface CapabilityItem {
  capability: string;
  jd_evidence: string;
  real_meaning: string;
  priority: Priority;
}

export interface MatchedPoint {
  user_experience: string;
  matched_capability: string;
  reason: string;
  confidence: Priority;
}

export interface WeakPoint {
  capability: string;
  reason: string;
  suggestion: string;
}

export interface ExperienceMatch {
  matched_points: MatchedPoint[];
  unmatched_or_weak_points: WeakPoint[];
}

export interface GapItem {
  gap: string;
  impact: string;
  priority: Priority;
  can_be_improved_short_term: boolean;
}

export interface ApplicationDecision {
  recommendation: ApplicationRecommendation;
  reason: string;
  risk_points: string[];
  next_step: string;
}

export interface LearningResource {
  topic: string;
  why_needed: string;
  recommended_resource_type: string;
  task: string;
}

export interface ProjectBoostingSuggestion {
  project_name: string;
  why_relevant: string;
  deliverables: string[];
  resume_value: string;
}

export interface DailyPlanItem {
  day: string;
  task: string;
  output: string;
}

export interface ActionPackage {
  learning_resources: LearningResource[];
  project_boosting_suggestions: ProjectBoostingSuggestion[];
  daily_plan: DailyPlanItem[];
}

export interface RewriteSuggestion {
  original_experience: string;
  jd_targeted_version: string;
  why_better: string;
}

export interface ResumeTailoring {
  principle: string;
  rewrite_suggestions: RewriteSuggestion[];
  missing_experience_warning: string[];
}

export interface MockInterviewItem {
  question: string;
  type: "岗位理解" | "简历深挖" | "产品能力" | "行为面试";
  why_asked: string;
  answer_framework: string;
}

export interface AnalysisResult {
  job_profile: JobProfile;
  capability_breakdown: CapabilityItem[];
  experience_match: ExperienceMatch;
  gap_analysis: GapItem[];
  application_decision: ApplicationDecision;
  action_package: ActionPackage;
  resume_tailoring: ResumeTailoring;
  mock_interview: MockInterviewItem[];
  authenticity_reminder: string;
}

export interface HistoryRecord {
  id: string;
  createdAt: string;
  form: AnalyzeFormData;
  result: AnalysisResult;
  feedback: string[];
}
