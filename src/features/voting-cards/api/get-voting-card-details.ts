import { useQuery } from "@tanstack/react-query";
import { useAtomValue } from "jotai";

import { apiClient } from "@/api/apiClient";

import { authAtom } from "../../auth/atoms";
import { VotingCardDetails } from "../../votes/types";

const getVotingCardDetails = async (id: number, token: string) => {
  const response = apiClient
    .url("voting-cards")
    .url(`/${id.toString()}`)
    .headers({ Authorization: `Bearer ${token}` })
    .get();
  return VotingCardDetails.parse(await response.json());
};

export function useVotingCardDetailsApi(id: number) {
  const auth = useAtomValue(authAtom);
  if (auth == null) {
    throw new Error("Auth atom is null");
  }
  return useQuery({
    queryKey: ["voting-card-detail", auth.access_token, id],
    queryFn: () => getVotingCardDetails(id, auth.access_token),
    throwOnError: true,
  });
}
