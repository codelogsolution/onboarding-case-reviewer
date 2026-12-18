export type AutonomyMode = "HUMAN_APPROVAL" | "EXCEPTION_ONLY";
export type Recommendation = "APPROVE" | "REJECT" | "REFER";

export interface OnboardingCase {
  id: string;
  customerName: string;
  identityNumber: string;
  address: string;
  employment: string;
  documents: string[];
  requiredDocuments: string[];
  riskIndicators: string[];
}

export interface AgentResult {
  agentName: string;
  status: "PENDING" | "RUNNING" | "COMPLETED" | "FAILED";
  findings: string[];
  score?: number;
  riskLevel?: "LOW" | "MEDIUM" | "HIGH";
  executionTime: number;
  error?: string;
}

export interface WorkflowState {
  caseId: string;
  autonomyMode: AutonomyMode;
  status: "RUNNING" | "COMPLETED" | "FAILED";
  agentResults: AgentResult[];
  trace: string[];
  recommendation?: Recommendation;
  explanation?: string;
  requiresHumanApproval: boolean;
  requiresManualReview: boolean;
}
