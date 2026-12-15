
import {
  OnboardingCase,
  WorkflowState,
  Agent
} from "../types";

import { documentAgent } from "../agents/documentAgent";
import { identityAgent } from "../agents/identityAgent";
import { riskAgent } from "../agents/riskAgent";

import { generateRecommendation } from
  "../agents/recommendationAgent";

const agents: Agent[] = [
  documentAgent,
  identityAgent,
  riskAgent
];

export async function runAgentWithRetry(
  agent: Agent,
  data: OnboardingCase,
  maxRetries = 1
) {
  let attempts = 0;

  while (attempts <= maxRetries) {
    try {
      const result = await agent.execute(data);

      if (result.status !== "COMPLETED") {
        throw new Error("Agent returned incomplete output");
      }

      return result;
    } catch (error) {
      attempts++;

      if (attempts > maxRetries) {
        return {
          agentName: agent.name,
          status: "FAILED" as const,
          findings: [],
          executionTime: 0,
          error: error instanceof Error
            ? error.message
            : "Unknown agent error"
        };
      }
    }
  }

  throw new Error("Unexpected retry failure");
}

export async function runSupervisor(
  data: OnboardingCase,
  autonomyMode: "HUMAN_APPROVAL" | "EXCEPTION_ONLY"
): Promise<WorkflowState> {

  const state: WorkflowState = {
    caseId: data.id,
    autonomyMode,
    status: "RUNNING",
    agentResults: [],
    trace: [],
    requiresHumanApproval: false,
    requiresManualReview: false
  };

  state.trace.push("Supervisor: Workflow started");

  try {
    for (const agent of agents) {
      state.trace.push(`${agent.name}: Started`);

      const result = await runAgentWithRetry(
        agent,
        data
      );

      state.agentResults.push(result);

      state.trace.push(
        `${agent.name}: ${result.status}`
      );
    }

    state.trace.push(
      "Supervisor: Passing findings to Recommendation Agent"
    );

    const finalResult = generateRecommendation(
      state.agentResults
    );

    state.recommendation = finalResult.recommendation;
    state.explanation = finalResult.explanation;

    if (autonomyMode === "HUMAN_APPROVAL") {
      state.requiresHumanApproval = true;
    } else if (finalResult.recommendation !== "APPROVE") {
      state.requiresManualReview = true;
    }

    state.status = "COMPLETED";

    state.trace.push(
      `Final recommendation: ${finalResult.recommendation}`
    );

    state.trace.push("Supervisor: Workflow completed");

    return state;

  } catch (error) {
    state.status = "FAILED";
    state.trace.push(
      `Supervisor failed: ${
        error instanceof Error ? error.message : "Unknown error"
      }`
    );

    return state;
  }
}
