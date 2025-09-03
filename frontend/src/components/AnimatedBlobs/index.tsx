"use client";
import { motion } from "framer-motion";

export function AnimatedBlobs() {
  return (
    <>
      <motion.div
        aria-hidden
        className="absolute -left-24 -top-24 size-[420px] rounded-full"
        style={{ background: "radial-gradient(50% 50% at 50% 50%, rgba(59,130,246,0.25), transparent 60%)" }}
        animate={{ x: [0, 20, -10, 0], y: [0, -20, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -right-16 top-32 size-[360px] rounded-full"
        style={{ background: "radial-gradient(50% 50% at 50% 50%, rgba(147,51,234,0.22), transparent 60%)" }}
        animate={{ x: [0, -15, 10, 0], y: [0, 10, -15, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
      />
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-[60%] size-[520px] -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(50% 50% at 50% 50%, rgba(16,185,129,0.18), transparent 60%)" }}
        animate={{ scale: [1, 1.06, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
      />
    </>
  );
}
