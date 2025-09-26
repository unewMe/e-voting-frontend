import { z } from "zod";

import { VotingType } from "../voting-cards/types";

export const Constituency = z.object({
  id: z.number(),
  constituencyNumber: z.number(),
  name: z.string(),
  votingType: z.nativeEnum(VotingType),
});

export type Constituency = z.infer<typeof Constituency>;
