import { Control, FieldPath, FieldValues } from "react-hook-form";
import { InterviewSchema } from "@/lib/validations";

export interface MultiSelectOption {
  label: string;
  value: string;
}

export interface MultiSelectProps {
  label: string;
  options: MultiSelectOption[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
}

export interface SelectOption {
  label: string;
  value: string;
}

export interface FormSelectProps {
  name:
    | "targetRole"
    | "interviewGoal"
    | "interviewMode"
    | "difficulty"
    | "duration";
  label: string;
  control: Control<InterviewSchema>;
  options: SelectOption[];
  placeholder?: string;
}
