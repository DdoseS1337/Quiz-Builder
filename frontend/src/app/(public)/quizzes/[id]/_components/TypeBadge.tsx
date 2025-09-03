// src/app/(public)/quizzes/[id]/_components/TypeBadge.tsx
"use client";

import { CircleHelp, Type as TypeIcon, ListChecks } from "lucide-react";

export default function TypeBadge({ type }: { type: string }) {
  const map: Record<string, { label: string; Icon: any; className: string }> = {
    BOOLEAN: { label: "True/False", Icon: CircleHelp, className: "bg-blue-100 text-blue-700" },
    INPUT: { label: "Input", Icon: TypeIcon, className: "bg-purple-100 text-purple-700" },
    CHECKBOX: { label: "Checkbox", Icon: ListChecks, className: "bg-emerald-100 text-emerald-700" },
  };
  const { label, Icon, className } = map[type] ?? map.INPUT;

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${className}`}>
      <Icon className="size-3.5" />
      {label}
    </span>
  );
}
