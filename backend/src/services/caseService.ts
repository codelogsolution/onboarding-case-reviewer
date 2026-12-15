
import db from "../database/db";
import { OnboardingCase } from "../types";

export function saveCase(data: OnboardingCase) {
  db.prepare(`
    INSERT OR REPLACE INTO cases
    (id, customer_name, case_data)
    VALUES (?, ?, ?)
  `).run(
    data.id,
    data.customerName,
    JSON.stringify(data)
  );

  return data;
}

export function getCases(): OnboardingCase[] {
  const rows = db.prepare(
    "SELECT case_data FROM cases ORDER BY created_at DESC"
  ).all() as { case_data: string }[];

  return rows.map(row =>
    JSON.parse(row.case_data) as OnboardingCase
  );
}

export function getCaseById(id: string) {
  const row = db.prepare(
    "SELECT case_data FROM cases WHERE id = ?"
  ).get(id) as { case_data: string } | undefined;

  return row
    ? JSON.parse(row.case_data) as OnboardingCase
    : null;
}
