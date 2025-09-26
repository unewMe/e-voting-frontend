import { z } from "zod";

export const BackendError = z
  .string()
  .transform((val) => {
    try {
      return JSON.parse(val);
    } catch {
      return val;
    }
  })
  .pipe(
    z.object({
      message: z.string(),
      statusCode: z.number(),
    }),
  );

export type BackendError = z.infer<typeof BackendError>;
