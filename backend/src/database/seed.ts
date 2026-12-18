
import fs from "node:fs";
import path from "node:path";
import { saveCase, getCases } from "../services/caseService";
import type { OnboardingCase } from "../types";

const samplePath = path.resolve("data/sample-cases.json");

if (getCases().length === 0) {
  const cases = JSON.parse(
    fs.readFileSync(samplePath, "utf-8")
  ) as OnboardingCase[];

  for (const onboardingCase of cases) {
    saveCase(onboardingCase);
  }

  console.log(`Seeded ${cases.length} onboarding cases.`);
} else {
  console.log("Database already contains onboarding cases. Skipping seed.");
}
