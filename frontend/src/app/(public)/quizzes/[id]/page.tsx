// src/app/(public)/quizzes/[id]/page.tsx
import { getQuiz } from "@services/quizzes.api";
import QuizDetailClient from "./QuizDetailClient";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const quiz = await getQuiz(id); // server-side fetch

  return <QuizDetailClient quiz={quiz} />;
}
