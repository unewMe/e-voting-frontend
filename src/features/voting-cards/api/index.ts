import { useVotingCardDetailsApi } from "./get-voting-card-details";
import { useGetVotingCardsApi } from "./get-voting-cards";

export const VotingCardsRepository = {
  useGetVotingCardsApi,
  useVotingCardDetailsApi,
} as const;
