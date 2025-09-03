"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useDeleteQuiz, useQuizzes } from "@features/quiz-builder/hooks/useQuizzes";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Search, Trash2 } from "lucide-react";
import { BackButton } from "@/components";

function useDebounced<T>(value: T, ms = 300) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}

export default function QuizzesPage() {
  const [q, setQ] = useState("");
  const debouncedQ = useDebounced(q, 350);
  const { data, isLoading, isError } = useQuizzes(debouncedQ);
  const del = useDeleteQuiz(debouncedQ);
  const items = data?.items ?? [];

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Quizzes</h1>
            <p className="mt-1 text-sm text-gray-500">
              {isLoading ? "Loading…" : `${items.length} item${items.length === 1 ? "" : "s"}`}
            </p>
          </div>
          <BackButton />
        </div>
      </motion.div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[260px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            className="w-full rounded-full border border-gray-200 bg-white pl-9 pr-3 py-2.5 text-sm shadow-sm outline-none transition focus:ring-2 focus:ring-black/70"
            placeholder="Search by title…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search by title"
          />
        </div>
        <Link
          href="/create"
          className="inline-flex items-center gap-2 rounded-xl bg-black px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-black/90 active:scale-[0.99]"
        >
          <Plus className="h-4 w-4" />
          Create
        </Link>
      </div>

      {/* Content */}
      {isError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">Failed to load</div>
      )}

      {isLoading ? (
        <GridSkeleton />
      ) : items.length === 0 ? (
        <EmptyState query={debouncedQ} />
      ) : (
        <motion.ul
          className="grid grid-cols-1 gap-3 md:grid-cols-2"
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
        >
          <AnimatePresence>
            {items.map((x: any) => (
              <motion.li
                key={x.id}
                layout
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.22 }}
                className="group rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link href={`/quizzes/${x.id}`} className="block truncate text-sm font-semibold hover:underline">
                      {x.title}
                    </Link>
                    <p className="mt-1 text-xs text-gray-500">
                      {x.questionsCount ?? 0} question{(x.questionsCount ?? 0) === 1 ? "" : "s"}
                    </p>
                  </div>
                  <ConfirmDelete onConfirm={() => del.mutate(x.id)} disabled={del.isPending} />
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}

/* ---------- Components ---------- */

function ConfirmDelete({ onConfirm, disabled }: { onConfirm: () => void; disabled?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-white px-3 py-2 text-sm font-medium text-red-700 shadow-sm transition hover:bg-red-50"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <Trash2 className="h-4 w-4" />
        Delete
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-xl"
              initial={{ y: 20, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 8, opacity: 0, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-lg font-semibold">Delete quiz?</h2>
              <p className="mt-1 text-sm text-gray-600">This action cannot be undone.</p>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
                  onClick={() => setOpen(false)}
                >
                  Cancel
                </button>
                <button
                  className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-600 px-3.5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-red-700 disabled:opacity-60"
                  onClick={() => {
                    onConfirm();
                    setOpen(false);
                  }}
                  disabled={disabled}
                >
                  {disabled ? "Deleting…" : "Delete"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function EmptyState({ query }: { query?: string }) {
  return (
    <motion.div
      className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <p className="text-lg font-medium">Nothing found</p>
      <p className="mt-1 text-sm text-gray-600">
        {query ? <>Request: “{query}”</> : <>Try creating your first quiz.</>}
      </p>
      <Link
        href="/create"
        className="mx-auto mt-4 inline-flex items-center gap-2 rounded-xl bg-black px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-black/90"
      >
        <Plus className="h-4 w-4" />
        Create quiz
      </Link>
    </motion.div>
  );
}

function GridSkeleton() {
  const rows = useMemo(() => Array.from({ length: 4 }), []);
  return (
    <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
      {rows.map((_, i) => (
        <li key={i} className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="h-4 w-48 animate-pulse rounded bg-gray-200/70" />
          <div className="mt-3 h-9 w-24 animate-pulse rounded bg-gray-200/70" />
        </li>
      ))}
    </ul>
  );
}
