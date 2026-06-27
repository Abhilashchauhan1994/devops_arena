"use client";

import { MultiSelectProps } from "@/types/ui";

export default function MultiSelect({
  label,
  options,
  value,
  onChange,
  disabled = false,
}: MultiSelectProps) {
  const toggle = (selectedValue: string) => {
    if (disabled) return;

    if (value.includes(selectedValue)) {
      onChange(value.filter((v) => v !== selectedValue));
    } else {
      onChange([...value, selectedValue]);
    }
  };

  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-zinc-200">{label}</label>

      <div className="flex flex-wrap gap-3">
        {options.map((option) => {
          const selected = value.includes(option.value);

          return (
            <button
              key={option.value}
              type="button"
              disabled={disabled}
              onClick={() => toggle(option.value)}
              className={`
                rounded-lg border px-4 py-2 text-sm transition-all
                ${
                  selected
                    ? "border-blue-500 bg-blue-600 text-white"
                    : "border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500"
                }
                ${disabled ? "cursor-not-allowed opacity-50" : ""}
              `}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
