"use client";

import { Controller, FieldValues } from "react-hook-form";

import { FormSelectProps } from "@/types/ui";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function FormSelect<T>({
  name,
  label,
  control,
  options,
  placeholder,
}: FormSelectProps) {
  return (
    <div className="space-y-2">
      <label>{label}</label>

      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Select value={field.value} onValueChange={field.onChange}>
            <SelectTrigger>
              <SelectValue placeholder={placeholder ?? `Select ${label}`} />
            </SelectTrigger>

            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
    </div>
  );
}
