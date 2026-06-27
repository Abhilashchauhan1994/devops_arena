import { z } from "zod";

export const interviewSchema = z.object({
  targetRole: z.string().min(1),

  experience: z.coerce.number().min(0),

  cloud: z.array(z.string()),
  cicd: z.array(z.string()),
  iac: z.array(z.string()),
  containers: z.array(z.string()),
  monitoring: z.array(z.string()),

  projects: z.string().optional(),
  strongestArea: z.string().optional(),
  weakestArea: z.string().optional(),

  interviewGoal: z.string().min(1),
  interviewMode: z.string().min(1),
  difficulty: z.string().min(1),
  duration: z.string().min(1),
});

export type InterviewSchema = z.infer<typeof interviewSchema>;
