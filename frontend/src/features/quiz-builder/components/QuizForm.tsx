"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { quizSchema, type QuizInput, type QuestionInput } from "../schemas/quiz.schemas";
import { useQuizDraft } from "../stores/useQuizDraft";
import { useMutation } from "@tanstack/react-query";
import { createQuiz } from "@services/quizzes.api";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { BadgeCheck, ArrowUp, ArrowDown, Trash2, Plus, Type as TypeIcon, ListChecks, ToggleRight } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import { CheckboxEditor } from "./CheckboxEditor";
import { useHasHydrated } from "../hooks/useHasHydrated";


export default function QuizForm() {
  const { draft, setDraft, reset: resetDraft } = useQuizDraft();

  const hydrated = useHasHydrated();

  const form = useForm<QuizInput>({
    resolver: zodResolver(quizSchema),
    defaultValues: draft,
    shouldUnregister: false,
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const { control, register, handleSubmit, watch, reset, formState } = form;
  const { fields, append, remove, move } = useFieldArray({ control, name: "questions" });

  useEffect(() => {
    if (hydrated) reset(useQuizDraft.getState().draft);
  }, [hydrated, reset]);

  useEffect(() => {
    if (!hydrated) return;
    const sub = watch((v) => setDraft(v as QuizInput));
    return () => sub.unsubscribe();
  }, [watch, setDraft, hydrated]);

  const m = useMutation({
    mutationFn: createQuiz,
    onSuccess: () => {
      toast.success("Quiz saved");
      reset({ title: "", status: "DRAFT", questions: [] });
      resetDraft();
    },
    onError: (e: any) => {
      toast.error(typeof e === "string" ? e : "Failed to save");
    },
  });

  const addQuestion = (type: QuestionInput["type"]) =>
    append({
      type,
      prompt: "",
      correct: [],
      options: type === "CHECKBOX" ? [{ label: "", value: "" }] : undefined,
    });

  const onValid = (data: QuizInput) => m.mutate(data);
  const onInvalid = () => {
    toast.error("Перевір форму — є помилки");
    const el = document.querySelector("[aria-invalid='true']") as HTMLInputElement | null;
    el?.focus();
  };

  const err = (path: string) =>
    path.split(".").reduce<any>((acc, key) => (acc && acc[key] ? acc[key] : undefined), formState.errors);

  const inputClass = (hasErr: boolean) =>
    [
      "w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm shadow-sm",
      "placeholder:text-gray-400",
      "focus:outline-none focus:ring-2 focus:ring-black/80",
      hasErr ? "border-red-400 focus:ring-red-500" : "border-gray-200",
      "transition-colors",
    ].join(" ");

  if (!hydrated) return <div className="text-sm text-gray-500">Loading draft…</div>;

  return (
    <>
      <Toaster position="top-right" />

      {/* Header / Steps */}
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <Step active>1. Title</Step>
        <Step active={fields.length > 0}>2. Questions</Step>
        <Step active={formState.isValid && fields.length > 0}>3. Save</Step>
      </div>

      {/* Top toolbar */}
      {(watch("title") || "").trim() && (
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <AddSelect onAdd={addQuestion} />
          <div className="ml-auto text-sm text-gray-500">
            {fields.length} question{fields.length === 1 ? "" : "s"}
          </div>
        </div>
      )}

      <form className="space-y-6" onSubmit={handleSubmit(onValid, onInvalid)}>
        {/* Title */}
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-gray-700">Quiz title</label>
          <input
            className={inputClass(!!err("title"))}
            placeholder="e.g. JavaScript Basics"
            {...register("title")}
            aria-invalid={!!err("title")}
          />
          {err("title")?.message ? (
            <p className="text-sm text-red-600">{String(err("title")?.message)}</p>
          ) : (
            <p className="text-xs text-gray-500">This name will appear in the quiz list</p>
          )}
        </div>

        {/* Questions list */}
        <LayoutGroup>
          <AnimatePresence initial={false}>
            {fields.map((f, i) => {
              const t = watch(`questions.${i}.type`);
              return (
                <motion.div
                  key={f.id}
                  layout
                  className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md"
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* header row */}
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <TypeBadge type={t} />
                    <span className="text-xs text-gray-500">#{i + 1}</span>

                    <div className="ml-auto flex items-center gap-1.5">
                      <IconButton
                        title="Move up"
                        onClick={() => i > 0 && move(i, i - 1)}
                        icon={<ArrowUp className="h-4 w-4" />}
                        disabled={i === 0}
                      />
                      <IconButton
                        title="Move down"
                        onClick={() => i < fields.length - 1 && move(i, i + 1)}
                        icon={<ArrowDown className="h-4 w-4" />}
                        disabled={i === fields.length - 1}
                      />
                      <IconButton
                        title="Remove"
                        onClick={() => remove(i)}
                        icon={<Trash2 className="h-4 w-4" />}
                        variant="danger"
                      />
                    </div>
                  </div>

                  {/* prompt */}
                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700">Question</label>
                    <input
                      className={inputClass(!!err(`questions.${i}.prompt`))}
                      placeholder="Type your question…"
                      {...register(`questions.${i}.prompt` as const)}
                      aria-invalid={!!err(`questions.${i}.prompt`)}
                    />
                    {err(`questions.${i}.prompt`)?.message && (
                      <p className="text-sm text-red-600">{String(err(`questions.${i}.prompt`)?.message)}</p>
                    )}
                  </div>

                  {/* BOOLEAN */}
                  {t === "BOOLEAN" && (
                    <div className="mt-3 space-y-2">
                      <label className="block text-sm font-medium text-gray-700">Correct answer</label>
                      <div className="flex flex-wrap gap-3">
                        <label className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm hover:bg-gray-50">
                          <input type="radio" value="true" {...register(`questions.${i}.correct.0` as const)} />
                          True
                        </label>
                        <label className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm hover:bg-gray-50">
                          <input type="radio" value="false" {...register(`questions.${i}.correct.0` as const)} />
                          False
                        </label>
                      </div>
                      {err(`questions.${i}.correct`)?.message && (
                        <p className="text-sm text-red-600">{String(err(`questions.${i}.correct`)?.message)}</p>
                      )}
                      {err(`questions.${i}.correct.0`)?.message && (
                        <p className="text-sm text-red-600">{String(err(`questions.${i}.correct.0`)?.message)}</p>
                      )}
                    </div>
                  )}

                  {/* INPUT */}
                  {t === "INPUT" && (
                    <div className="mt-3 space-y-1">
                      <label className="block text-sm font-medium text-gray-700">Expected answer</label>
                      <input
                        className={inputClass(!!err(`questions.${i}.correct.0`))}
                        placeholder="(optional, but recommended)"
                        {...register(`questions.${i}.correct.0` as const)}
                        aria-invalid={!!err(`questions.${i}.correct.0`)}
                      />
                      {err(`questions.${i}.correct`)?.message && (
                        <p className="text-sm text-red-600">{String(err(`questions.${i}.correct`)?.message)}</p>
                      )}
                    </div>
                  )}

                  {/* CHECKBOX */}
                  {t === "CHECKBOX" && (
                    <div className="mt-3">
                      <CheckboxEditor
                        control={control}
                        index={i}
                        register={register}
                        watch={watch}
                        err={err}
                        inputClass={inputClass}
                      />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </LayoutGroup>

        {/* Sticky submit bar */}
        <div className="sticky bottom-4 z-10">
          <div className="mx-auto flex max-w-3xl items-center justify-between rounded-2xl border border-gray-200 bg-white/80 p-3 shadow-sm backdrop-blur-md">
            <div className="flex items-center gap-1 text-xs text-gray-600">
              {m.isPending ? "Saving…" : "Autosaved draft"} ·
              <span className="inline-flex items-center gap-1">
                <BadgeCheck className="h-3 w-3 text-emerald-600" />
                ready
              </span>
            </div>

            <button
              className="inline-flex items-center gap-2 rounded-xl bg-black px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-black/90 disabled:opacity-60"
              type="submit"
              disabled={m.isPending}
            >
              {m.isPending ? "Saving…" : "Create quiz"}
            </button>
          </div>
        </div>
      </form>
    </>
  );
}

/* ---------- UI subcomponents ---------- */

function Step({ children, active }: { children: React.ReactNode; active?: boolean }) {
  return (
    <span
      className={[
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium",
        active ? "bg-black text-white" : "bg-gray-100 text-gray-700",
      ].join(" ")}
    >
      {children}
    </span>
  );
}

function AddSelect({ onAdd }: { onAdd: (t: QuestionInput["type"]) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-sm shadow-sm transition hover:bg-gray-50"
        onClick={() => setOpen((o) => !o)}
      >
        <Plus className="h-4 w-4" /> Add question
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute left-0 z-20 mt-2 w-56 rounded-xl border border-gray-200 bg-white p-2 shadow-md"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
          >
            <MenuItem
              onClick={() => {
                onAdd("INPUT");
                setOpen(false);
              }}
              icon={<TypeIcon className="h-4 w-4" />}
              label="Input"
            />
            <MenuItem
              onClick={() => {
                onAdd("BOOLEAN");
                setOpen(false);
              }}
              icon={<ToggleRight className="h-4 w-4" />}
              label="Boolean"
            />
            <MenuItem
              onClick={() => {
                onAdd("CHECKBOX");
                setOpen(false);
              }}
              icon={<ListChecks className="h-4 w-4" />}
              label="Checkbox"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MenuItem({ onClick, icon, label }: { onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition hover:bg-gray-50"
    >
      {icon}
      {label}
    </button>
  );
}

function IconButton({
  title,
  onClick,
  icon,
  disabled,
  variant = "default",
}: {
  title: string;
  onClick: () => void;
  icon: React.ReactNode;
  disabled?: boolean;
  variant?: "default" | "danger";
}) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      onClick={onClick}
      disabled={disabled}
      className={[
        "inline-flex h-9 w-9 items-center justify-center rounded-xl border text-sm shadow-sm transition",
        "focus:outline-none focus:ring-2 focus:ring-black/50 disabled:opacity-40",
        variant === "danger"
          ? "border-red-200 text-red-700 hover:bg-red-50"
          : "border-gray-200 text-gray-700 hover:bg-gray-50",
      ].join(" ")}
    >
      {icon}
    </button>
  );
}

function TypeBadge({ type }: { type: QuestionInput["type"] }) {
  const map: Record<QuestionInput["type"], { label: string; className: string; icon: React.ReactNode }> = {
    BOOLEAN: {
      label: "True/False",
      className: "bg-blue-100 text-blue-700",
      icon: <ToggleRight className="h-3.5 w-3.5" />,
    },
    INPUT: { label: "Input", className: "bg-purple-100 text-purple-700", icon: <TypeIcon className="h-3.5 w-3.5" /> },
    CHECKBOX: {
      label: "Checkbox",
      className: "bg-emerald-100 text-emerald-700",
      icon: <ListChecks className="h-3.5 w-3.5" />,
    },
  };
  const c = map[type];

  if (!c) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-500">
        Unknown
      </span>
    );
  }
  return (
    <span
      className={["inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium", c.className].join(
        " "
      )}
    >
      {c.icon}
      {c.label}
    </span>
  );
}
