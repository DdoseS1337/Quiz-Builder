// src/app/(public)/quizzes/[id]/QuizDetailClient.tsx
"use client";

import { motion } from "framer-motion";
import QuestionCard from "./_components/QuestionCard";
import { BackButton } from "@/components";

export default function QuizDetailClient({ quiz }: { quiz: any }) {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <motion.h1
          className="text-3xl font-extrabold tracking-tight"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {quiz.title}
        </motion.h1>
        <BackButton />
      </div>

      <motion.div
        className="space-y-6"
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
      >
        {quiz.questions.map((q: any, idx: number) => (
          <QuestionCard key={q.id} index={idx} question={q} />
        ))}
      </motion.div>
    </div>
  );
}
