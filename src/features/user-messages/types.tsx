import { z } from "zod";

export const UserMessage = z.object({
  id: z.number().int().positive(),
  message: z.string(),
  isDangerous: z.boolean(),
});

export type UserMessage = z.infer<typeof UserMessage>;
