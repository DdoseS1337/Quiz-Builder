"use client";
import { useMotionValue, useTransform, motion } from "framer-motion";
import { useRef } from "react";

export function MagneticButton({
  href,
  children,
  icon,
}: {
  href: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useTransform(my, [-20, 20], [6, -6]);
  const rotateY = useTransform(mx, [-20, 20], [-6, 6]);

  return (
    <motion.a
      ref={ref}
      href={href}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        mx.set(Math.max(-20, Math.min(20, x / 6)));
        my.set(Math.max(-20, Math.min(20, y / 6)));
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={{ rotateX, rotateY }}
      className="btn group relative overflow-hidden rounded-xl border border-black/10 bg-black px-4 py-2 text-white shadow-md transition-all hover:shadow-lg active:scale-[0.99]"
    >
      <motion.span
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          background: "radial-gradient(120px 60px at var(--mx,50%) 0%, rgba(255,255,255,0.25), transparent)",
        }}
      />
      <span className="inline-flex items-center gap-2">
        {icon}
        <span>{children}</span>
      </span>
    </motion.a>
  );
}
