import { json } from "@lib/fetcher";
const BASE = process.env.NEXT_PUBLIC_API_URL!;

export const createQuiz = (data: any) => {
  console.log("data", data);
  return json(
    fetch(`${BASE}/quizzes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
  );
};

export const listQuizzes = (p?: { q?: string; page?: number; limit?: number }) => {
  const qs = new URLSearchParams();
  if (p?.q) qs.set("q", p.q);
  if (p?.page) qs.set("page", String(p.page));
  if (p?.limit) qs.set("limit", String(p.limit));
  return json(fetch(`${BASE}/quizzes${qs.toString() ? `?${qs}` : ""}`, { cache: "no-store" }));
};

export const getQuiz = (id: string) => json(fetch(`${BASE}/quizzes/${id}`, { cache: "no-store" }));
export const deleteQuiz = (id: string) => json(fetch(`${BASE}/quizzes/${id}`, { method: "DELETE" }));
