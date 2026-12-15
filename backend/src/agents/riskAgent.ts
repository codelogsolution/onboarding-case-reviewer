
import { Agent } from "../types";

export const riskAgent: Agent = {
  name: "Risk Indicator Agent",

  async execute(data) {
    const start = Date.now();

    const count = data.riskIndicators.length;

    const riskLevel =
      count >= 2 ? "HIGH" :
      count === 1 ? "MEDIUM" : "LOW";

    return {
      agentName: this.name,
      status: "COMPLETED",
      findings: count
        ? data.riskIndicators.map(
            indicator => `Risk identified: ${indicator}`
          )
        : ["No predefined risk indicators identified."],
      riskLevel,
      executionTime: Date.now() - start
    };
  }
};
