"use client";

import { motion } from "framer-motion";
import { ArrowLeftCircle, FilePlus2 } from "lucide-react";
import Link from "next/link";
import QuizForm from "@features/quiz-builder/components/QuizForm";
import { BackButton } from "@/components";

export default function CreatePage() {
  return (
    <div className="space-y-8">
      {/* header */}
      <div className="flex items-center justify-between">
        <motion.h1
          className="flex items-center gap-2 text-3xl font-extrabold tracking-tight"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <FilePlus2 className="h-7 w-7 text-indigo-600" />
          Create Quiz
        </motion.h1>

        <BackButton />
      </div>

      {/* description */}
      <motion.p
        className="max-w-2xl text-sm text-gray-600"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Add a title, select question types (input, logical, or check box), and save the quiz.
      </motion.p>

      <motion.div
        className="section mx-auto max-w-3xl rounded-2xl border border-gray-500 p-4"
        initial={{
          opacity: 0,
          y: 10,
          scale: 0.98,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.35,
          ease: "easeOut",
        }}
      >
        <QuizForm />
      </motion.div>
    </div>
  );
}
