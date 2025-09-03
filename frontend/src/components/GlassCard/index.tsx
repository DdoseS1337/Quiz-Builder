"use client";
import { motion } from "framer-motion";

export function GlassCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="group relative rounded-3xl border border-white/40 bg-white/60 p-8 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] backdrop-blur-xl"
    >
      {/* card glow on hover */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 rounded-3xl opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(60% 60% at 50% 0%, rgba(99,102,241,0.18), transparent)" }}
      />
      {children}
    </motion.div>
  );
}
