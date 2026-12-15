
import { AgentResult, Recommendation } from "../types";

export function generateRecommendation(
  results: AgentResult[]
): {
  recommendation: Recommendation;
  explanation: string;
} {
  const failed = results.some(
    result => result.status !== "COMPLETED"
  );

  if (failed) {
    return {
      recommendation: "REFER",
      explanation: "One or more agents failed. Manual review is required."
    };
  }

  const findings = results.flatMap(
    result => result.findings
  );

  const document = results.find(
    result => result.agentName === "Document Completeness Agent"
  );

  const identity = results.find(
    result => result.agentName === "Identity Consistency Agent"
  );

  const risk = results.find(
    result => result.agentName === "Risk Indicator Agent"
  );

  if (
    (risk?.riskLevel === "HIGH") ||
    (document?.score === 40 && identity?.score === 40)
  ) {
    return {
      recommendation: "REJECT",
      explanation: findings.join(" ") +
        " Multiple significant issues were identified."
    };
  }

  if (
    document?.score !== 100 ||
    identity?.score !== 100 ||
    risk?.riskLevel === "MEDIUM"
  ) {
    return {
      recommendation: "REFER",
      explanation: findings.join(" ") +
        " Additional human verification is required."
    };
  }

  return {
    recommendation: "APPROVE",
    explanation: "All automated checks passed. " +
      findings.join(" ")
  };
}
