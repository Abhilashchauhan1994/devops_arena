import { InterviewFormData } from "./interview";

export interface InterviewSession {
  id: string;
  status: "pending" | "active" | "completed";

  config: InterviewFormData;

  createdAt: string;
}
