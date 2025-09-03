"use client";
import Link from "next/link";

export function GhostButton({
  href,
  children,
  icon,
}: {
  href: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="btn rounded-xl border border-black/10 bg-white/70 px-4 py-2 text-gray-800 backdrop-blur-md transition-all hover:shadow-md active:scale-[0.99]"
    >
      <span className="inline-flex items-center gap-2">
        {icon}
        {children}
      </span>
    </Link>
  );
}
