import { z } from "zod";

import { VotingType } from "../voting-cards/types";

export const Candidate = z.object({
  id: z.number(),
  firstName: z.string(),
  lastName: z.string(),
  party: z.string(),
  electionProgram: z.string(),
});

export const CardAssignment = z.object({
  numberOnCard: z.number(),
  candidate: Candidate,
});

export const VotingCardDetails = z.object({
  id: z.number(),
  year: z.number(),
  votingType: z.nativeEnum(VotingType),
  instriuctions: z.string(),
  title: z.string(),
  cardAssignment: z.array(CardAssignment),
  hasVoted: z.boolean(),
});

export type Candidate = z.infer<typeof Candidate>;
export type CardAssignment = z.infer<typeof CardAssignment>;
export type VotingCardDetails = z.infer<typeof VotingCardDetails>;

export const Vote = z.object({
  candidates: z.array(Candidate),
  votingCardId: z.number(),
});

export type Vote = z.infer<typeof Vote>;
