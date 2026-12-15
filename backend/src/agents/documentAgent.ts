
import { Agent } from "../types";

export const documentAgent: Agent = {
  name: "Document Completeness Agent",

  async execute(data) {
    const start = Date.now();

    const missing = data.requiredDocuments.filter(
      doc => !data.documents.includes(doc)
    );

    return {
      agentName: this.name,
      status: "COMPLETED",
      findings: missing.length
        ? [`Missing documents: ${missing.join(", ")}`]
        : ["All required documents are available."],
      score: missing.length === 0 ? 100 : 40,
      executionTime: Date.now() - start
    };
  }
};
