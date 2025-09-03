// src/app/(public)/quizzes/[id]/_components/QuestionCard.tsx
"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import TypeBadge from "./TypeBadge";

export default function QuestionCard({ index, question }: { index: number; question: any }) {
  const q = question;

  return (
    <motion.div
      className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white/70 p-5 shadow-sm backdrop-blur-md transition hover:shadow-lg"
      variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
    >
      {/* header */}
      <div className="mb-3 flex items-center justify-between">
        <span className="text-base font-medium">
          {index + 1}. {q.prompt}
        </span>
        <TypeBadge type={q.type} />
      </div>

      {/* body */}
      <div className="space-y-2 text-sm text-gray-700">
        {q.type === "BOOLEAN" && (
          <p className="flex items-center gap-2">
            <CheckCircle2 className="size-4 text-emerald-500" />
            Correct: <span className="font-medium text-gray-900">{q.correct?.[0]}</span>
          </p>
        )}

        {q.type === "INPUT" && (
          <p>
            Expected:{" "}
            <span className="rounded bg-gray-100 px-2 py-0.5 font-mono text-sm text-gray-800">
              {q.correct?.[0] ?? "—"}
            </span>
          </p>
        )}

        {q.type === "CHECKBOX" && (
          <ul className="list-disc space-y-1 pl-5">
            {(q.options ?? []).map((o: any) => {
              const ok = q.correct?.includes(o.value);
              return (
                <li key={o.id} className={ok ? "font-medium text-emerald-600" : ""}>
                  {o.label}
                  {ok && (
                    <span className="ml-2 rounded bg-emerald-100 px-2 py-0.5 text-xs text-emerald-700">Correct</span>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </motion.div>
  );
}
