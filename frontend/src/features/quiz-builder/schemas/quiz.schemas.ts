// quiz.schemas.ts
import { z } from "zod";

export const optionSchema = z.object({
  label: z.string().min(1, "Enter the option name"),
  value: z.string().min(1, "Enter option value"),
});

export const questionSchema = z
  .object({
    type: z.enum(["BOOLEAN", "INPUT", "CHECKBOX"], { message: "Choose the type of question" }),
    prompt: z.string().min(1, "Enter the question text"),
    options: z.array(optionSchema).optional(),
    correct: z
      .array(z.string(), { error: "You must indicate the correct answer." })
      .min(1, "You must indicate the correct answer."),
    order: z.number().int().nonnegative().optional(),
  })
  .superRefine((q, ctx) => {
    if (q.type === "BOOLEAN" && q.correct[0] !== "true" && q.correct[0] !== "false") {
      ctx.addIssue({ code: "custom", path: ["correct", 0], message: "Choose True or False" });
    }
    if (q.type === "CHECKBOX") {
      if (!q.options?.length) {
        ctx.addIssue({ code: "custom", path: ["options"], message: "Add at least one option" });
      }
      const optionValues = new Set(q.options?.map((o) => o.value));
      if (q.correct.some((v) => !optionValues.has(v))) {
        ctx.addIssue({
          code: "custom",
          path: ["correct"],
          message: "Correct answers must match the options",
        });
      }
    }
  });

export const quizSchema = z.object({
  title: z.string().min(1, "Enter the quiz name"),
  status: z.enum(["DRAFT", "PUBLISHED"]).optional(),
  questions: z.array(questionSchema).min(1, "Add at least one question"),
});

export type QuizInput = z.infer<typeof quizSchema>;
export type QuestionInput = z.infer<typeof questionSchema>;
