export type ToolInput = {
  tool: string;

  plan: string;

  monthlySpend: number;

  seats: number;
};

export type AuditForm = {
  teamSize: number;

  useCase: string;

  tools: ToolInput[];
};

export type AuditRecommendation = {
  tool: string;

  currentSpend: number;

  recommendedPlan: string;

  savings: number;

  reason: string;
};

export type AuditResult = {
  monthlySavings: number;

  annualSavings: number;

  recommendations: AuditRecommendation[];
};