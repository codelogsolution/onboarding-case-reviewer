
import { Router } from "express";
import { z } from "zod";
import { runSupervisor } from "../orchestrator/supervisor";
import { getCaseById } from "../services/caseService";
import db from "../database/db";

const router = Router();

const reviewSchema = z.object({
  caseId: z.string().min(1),
  autonomyMode: z.enum([
    "HUMAN_APPROVAL",
    "EXCEPTION_ONLY"
  ])
});

router.post("/run", async (req, res) => {
  const parsed = reviewSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      error: "Invalid review request",
      details: parsed.error.issues
    });
  }

  const onboardingCase = getCaseById(
    parsed.data.caseId
  );

  if (!onboardingCase) {
    return res.status(404).json({
      error: "Onboarding case not found"
    });
  }

  const result = await runSupervisor(
    onboardingCase,
    parsed.data.autonomyMode
  );

  db.prepare(`
    INSERT INTO workflow_runs
    (case_id, autonomy_mode, workflow_state)
    VALUES (?, ?, ?)
  `).run(
    onboardingCase.id,
    parsed.data.autonomyMode,
    JSON.stringify(result)
  );

  return res.json(result);
});

export default router;
