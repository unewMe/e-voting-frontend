import { useQuery } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import { z } from "zod";

import { apiClient } from "@/api/apiClient";
import { authAtom } from "@/features/auth/atoms";

import { ElectionBoard } from "../types";

const getElectionBoards = async (token: string) => {
  const response = apiClient
    .url("election-boards")
    .headers({ Authorization: `Bearer ${token}` })
    .get();
  return z.array(ElectionBoard).parse(await response.json());
};

export function useGetElectionBoardsApi() {
  const auth = useAtomValue(authAtom);
  if (auth == null) {
    throw new Error("Auth atom is null");
  }
  return useQuery({
    queryKey: ["election-boards", auth.access_token],
    queryFn: () => getElectionBoards(auth.access_token),
    throwOnError: true,
  });
}
