import { useQuery } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import { z } from "zod";

import { apiClient } from "@/api/apiClient";
import { authAtom } from "@/features/auth/atoms";

import { CandidateWithCommitte } from "../types";

const getCandidates = async (token: string) => {
  const response = apiClient
    .url("candidates")
    .headers({ Authorization: `Bearer ${token}` })
    .get();
  return z.array(CandidateWithCommitte).parse(await response.json());
};

export function useGetCandidatesApi() {
  const auth = useAtomValue(authAtom);
  if (auth == null) {
    throw new Error("Auth atom is null");
  }
  return useQuery({
    queryKey: ["candidates", auth.access_token],
    queryFn: () => getCandidates(auth.access_token),
    throwOnError: true,
  });
}
