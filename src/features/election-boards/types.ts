import { z } from "zod";

import { Constituency } from "../constituencies/types";

export const ElectionBoard = z.object({
  id: z.number(),
  address: z.string(),
  number: z.number(),
  constituencies: z.array(Constituency),
});

export type ElectionBoard = z.infer<typeof ElectionBoard>;
