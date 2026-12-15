
import fs from "node:fs";
import path from "node:path";
import { saveCase } from "../services/caseService";
import { OnboardingCase } from "../types";

const samplePath = path.resolve(
  "data/sample-cases.json"
);

const cases = JSON.parse(
  fs.readFileSync(samplePath, "utf-8")
) as OnboardingCase[];

for (const onboardingCase of cases) {
  saveCase(onboardingCase);
}

console.log(`Seeded ${cases.length} onboarding cases.`);
