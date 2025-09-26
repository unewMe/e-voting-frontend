import { useQuery } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import { z } from "zod";

import { apiClient } from "@/api/apiClient";

import { authAtom } from "../../auth/atoms";
import { VotingCard } from "../types";

const getVotingCards = async (token: string) => {
  const response = apiClient
    .url("voting-cards")
    .headers({ Authorization: `Bearer ${token}` })
    .get();
  return z.array(VotingCard).parse(await response.json());
};

export function useGetVotingCardsApi() {
  const auth = useAtomValue(authAtom);
  if (auth == null) {
    throw new Error("Auth atom is null");
  }
  return useQuery({
    queryKey: ["voting-cards", auth.access_token],
    queryFn: () => getVotingCards(auth.access_token),
    throwOnError: true,
  });
}
