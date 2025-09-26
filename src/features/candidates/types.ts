import { z } from "zod";

import { Candidate } from "../votes/types";

export const ElectionCommittee = z.object({
  id: z.number(),
  name: z.string(),
});

export type ElectionCommittee = z.infer<typeof ElectionCommittee>;

export const CandidateWithCommitte = Candidate.extend({
  electionCommittee: ElectionCommittee.nullable(),
});
export type CandidateWithCommitte = z.infer<typeof CandidateWithCommitte>;
