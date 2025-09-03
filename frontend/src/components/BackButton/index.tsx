"use client";
import { useRouter } from "next/navigation";

export function BackButton({ label = "Back" }) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
    >
      ← {label}
    </button>
  );
}
