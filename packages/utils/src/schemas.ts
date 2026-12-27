import { z } from "zod";

export const feedbackSchema = z.object({
  name: z.string().trim().min(1, "请填写姓名").max(40, "姓名不能超过 40 个字符"),
  message: z.string().trim().min(1, "请填写留言").max(500, "留言不能超过 500 个字符"),
});

export type FeedbackInput = z.infer<typeof feedbackSchema>;

export type ParseResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };

export function parseFeedback(input: unknown): ParseResult<FeedbackInput> {
  const result = feedbackSchema.safeParse(input);

  if (!result.success) {
    return {
      success: false,
      error: result.error.issues[0]?.message ?? "校验失败",
    };
  }

  return { success: true, data: result.data };
}
