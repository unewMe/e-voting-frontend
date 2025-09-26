import { useQuery } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import { z } from "zod";

import { apiClient } from "@/api/apiClient";

import { authAtom } from "../auth/atoms";
import { ElectionCommittee } from "../candidates/types";

const getComittes = async (token: string) => {
  const response = apiClient
    .url("election-committees")
    .headers({ Authorization: `Bearer ${token}` })
    .get();
  return z.array(ElectionCommittee).parse(await response.json());
};

function useGetCommiteesApi() {
  const auth = useAtomValue(authAtom);
  if (auth == null) {
    throw new Error("Auth atom is null");
  }
  return useQuery({
    queryKey: ["election-comittes", auth.access_token],
    queryFn: () => getComittes(auth.access_token),
    throwOnError: true,
  });
}

export const ElectionComitteRepository = {
  useGetCommiteesApi,
} as const;
