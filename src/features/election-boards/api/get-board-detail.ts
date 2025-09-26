import { useQuery } from "@tanstack/react-query";
import { useAtomValue } from "jotai";

import { apiClient } from "@/api/apiClient";
import { ElectionBoard } from "@/features/election-boards/types";

import { authAtom } from "../../auth/atoms";

const getBoardDetail = async (token: string, id: string) => {
  const response = apiClient
    .url(`election-boards/${id}`)
    .headers({ Authorization: `Bearer ${token}` })
    .get();
  return ElectionBoard.parse(await response.json());
};

export function useGetElectionBoardDetail(id: string) {
  const auth = useAtomValue(authAtom);
  if (auth == null) {
    throw new Error("Auth atom is null");
  }
  return useQuery({
    queryKey: ["election-board", auth.access_token],
    queryFn: () => getBoardDetail(auth.access_token, id),
    throwOnError: true,
  });
}
