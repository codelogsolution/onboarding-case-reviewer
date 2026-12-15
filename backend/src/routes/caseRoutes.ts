
import { Router } from "express";
import { z } from "zod";
import {
  getCases,
  getCaseById,
  saveCase
} from "../services/caseService";

const router = Router();

const caseSchema = z.object({
  id: z.string().min(1),
  customerName: z.string().min(2),
  identityNumber: z.string().min(1),
  address: z.string().min(1),
  employment: z.string().min(1),
  documents: z.array(z.string()),
  requiredDocuments: z.array(z.string()),
  riskIndicators: z.array(z.string())
});

router.get("/", (_req, res) => {
  res.json(getCases());
});

router.get("/:id", (req, res) => {
  const onboardingCase = getCaseById(req.params.id);

  if (!onboardingCase) {
    return res.status(404).json({
      error: "Case not found"
    });
  }

  return res.json(onboardingCase);
});

router.post("/", (req, res) => {
  const parsed = caseSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      error: "Invalid case data",
      details: parsed.error.issues
    });
  }

  const saved = saveCase(parsed.data);

  return res.status(201).json(saved);
});

export default router;
