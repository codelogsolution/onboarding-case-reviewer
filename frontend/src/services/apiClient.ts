import axios from "axios";
import type { OnboardingCase, AutonomyMode, WorkflowState } from "../types";

const api = axios.create({
  baseURL: "http://localhost:5001/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getCases = async (): Promise<OnboardingCase[]> => {
  const response = await api.get<OnboardingCase[]>("/cases");
  return response.data;
};

export const runReview = async (
  caseId: string,
  autonomyMode: AutonomyMode,
): Promise<WorkflowState> => {
  const response = await api.post<WorkflowState>("/reviews/run", {
    caseId,
    autonomyMode,
  });
  return response.data;
};

export default api;
