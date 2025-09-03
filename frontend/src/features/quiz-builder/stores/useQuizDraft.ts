"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { QuizInput } from "../schemas/quiz.schemas";

const empty: QuizInput = { title: "", status: "DRAFT", questions: [] };

type DraftState = {
  draft: QuizInput;
  setDraft: (partial: Partial<QuizInput>) => void;
  reset: () => void;
};

export const useQuizDraft = create<DraftState>()(
  persist(
    (set, get) => ({
      draft: empty,
      setDraft: (partial) => set({ draft: { ...get().draft, ...partial } }),
      reset: () => set({ draft: empty }),
    }),
    { name: "quiz-draft", storage: createJSONStorage(() => window.localStorage), version: 1 }
  )
);
