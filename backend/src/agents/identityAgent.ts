
import type { Agent, OnboardingCase, AgentResult } from "../types/index.js";

export const identityAgent: Agent = {
  name: "Identity Consistency Agent",

  async execute(onboardingCase: OnboardingCase): Promise<AgentResult> {
    const startTime = Date.now();

    // Synthetic validation rule for this assignment only.
    const identityValid = /^PAN\d{6}$/.test(
      onboardingCase.identityNumber.trim()
    );

    const addressValid = onboardingCase.address.trim().length >= 5;

    const findings: string[] = [];

    if (!identityValid) {
      findings.push("Identity number format is invalid.");
    }

    if (!addressValid) {
      findings.push("Address is missing or incomplete.");
    }

    if (identityValid && addressValid) {
      findings.push("Identity number and address passed basic consistency checks.");
    }

    return {
      agentName: "Identity Consistency Agent",
      status: "COMPLETED",
      findings,
      score: identityValid && addressValid ? 100 : 40,
      executionTime: Date.now() - startTime,
    };
  },
};
