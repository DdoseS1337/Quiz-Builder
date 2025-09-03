"use client";

import { AnimatedBlobs, GlassCard, MagneticButton, GhostButton } from "@/components";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Sparkles, PlayCircle, ListChecks } from "lucide-react";
import { useRef } from "react";

export default function Home() {
  return (
    <div className="relative isolate min-h-[80dvh] overflow-hidden rounded-3xl bg-gradient-to-b from-white to-gray-50 p-0">
      {/* animated blobs background */}
      <AnimatedBlobs />

      {/* sparkle badge */}
      <div className="pointer-events-none absolute right-6 top-6 z-10">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="inline-flex select-none items-center gap-2 rounded-full bg-white/70 px-4 py-2 backdrop-blur-md ring-1 ring-black/5 shadow-sm"
        >
          <Sparkles className="size-4" />
          <span className="text-xs font-medium">Hi!</span>
        </motion.div>
      </div>

      {/* glass hero card */}
      <div className="relative z-10 mx-auto mt-24 max-w-3xl px-6">
        <GlassCard>
          <motion.h1
            className="bg-gradient-to-br from-black via-gray-800 to-gray-600 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Quiz Builder
          </motion.h1>

          <motion.p
            className="mt-3 max-w-2xl text-balance text-base text-gray-600 sm:text-lg"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            Create interactive quizzes in minutes. Add questions, options, and share with your team. Beautiful. Fast.
            With attention to detail.
          </motion.p>

          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticButton href="/create" icon={<PlayCircle className="size-4" />}>
              Create
            </MagneticButton>
            <GhostButton href="/quizzes" icon={<ListChecks className="size-4" />}>
              Quizzes
            </GhostButton>
          </div>
        </GlassCard>
      </div>

      {/* subtle footer gradient */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-white to-transparent" />
    </div>
  );
}
