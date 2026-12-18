
import { describe, it, expect } from "vitest";

import {
  runSupervisor,
  runAgentWithRetry
} from "../src/orchestrator/supervisor";

import type {
  OnboardingCase,
  Agent
} from "../src/types";

// Valid synthetic customer
const validCase: OnboardingCase = {
  id: "CASE-001",
  customerName: "John Smith",
  identityNumber: "PAN123456",
  address: "New Delhi, India",
  employment: "Software Engineer",
  documents: [
    "PAN Card",
    "Address Proof",
    "Employment Proof"
  ],
  requiredDocuments: [
    "PAN Card",
    "Address Proof",
    "Employment Proof"
  ],
  riskIndicators: []
};

// Invalid synthetic customer
const riskyCase: OnboardingCase = {
  id: "CASE-002",
  customerName: "David Brown",
  identityNumber: "INVALID",
  address: "New Delhi",
  employment: "Business Owner",
  documents: ["PAN Card"],
  requiredDocuments: [
    "PAN Card",
    "Address Proof",
    "Employment Proof"
  ],
  riskIndicators: [
    "Address mismatch",
    "Identity discrepancy"
  ]
};

describe("Onboarding Supervisor Tests", () => {

  it("should APPROVE a valid onboarding case", async () => {
    const result = await runSupervisor(
      validCase,
      "EXCEPTION_ONLY"
    );

    expect(result.status).toBe("COMPLETED");
    expect(result.recommendation).toBe("APPROVE");
    expect(result.agentResults).toHaveLength(3);
    expect(result.requiresManualReview).toBe(false);
  });

  it("should REJECT a high-risk onboarding case", async () => {
    const result = await runSupervisor(
      riskyCase,
      "EXCEPTION_ONLY"
    );

    expect(result.status).toBe("COMPLETED");
    expect(result.recommendation).toBe("REJECT");
    expect(result.requiresManualReview).toBe(true);
  });

  it("should require human approval in HUMAN_APPROVAL mode", async () => {
    const result = await runSupervisor(
      validCase,
      "HUMAN_APPROVAL"
    );

    expect(result.requiresHumanApproval).toBe(true);
  });

  it("should retry an agent when its first execution fails", async () => {
    let attempts = 0;

    const mockAgent: Agent = {
      name: "Test Agent",

      execute: async () => {
        attempts++;

        if (attempts === 1) {
          throw new Error("Temporary failure");
        }

        return {
          agentName: "Test Agent",
          status: "COMPLETED",
          findings: ["Test passed"],
          executionTime: 10
        };
      }
    };

    const result = await runAgentWithRetry(
      mockAgent,
      validCase
    );

    expect(attempts).toBe(2);
    expect(result.status).toBe("COMPLETED");
  });

});
