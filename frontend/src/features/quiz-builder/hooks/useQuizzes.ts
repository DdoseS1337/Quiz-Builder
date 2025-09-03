import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as api from "@services/quizzes.api";

export function useQuizzes(q?: string) {
  return useQuery({ queryKey: ["quizzes", q], queryFn: () => api.listQuizzes(q ? { q } : undefined) });
}

export function useDeleteQuiz(q?: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.deleteQuiz(id),
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: ["quizzes", q] });
      const prev = qc.getQueryData<any>(["quizzes", q]);
      qc.setQueryData(["quizzes", q], (old: any) => ({ ...old, items: old.items.filter((x: any) => x.id !== id) }));
      return { prev };
    },
    onError: (_e, _id, ctx) => ctx?.prev && qc.setQueryData(["quizzes", q], ctx.prev),
    onSettled: () => qc.invalidateQueries({ queryKey: ["quizzes", q] }),
  });
}
