import { useMutation } from "@tanstack/react-query";
import { useAtomValue } from "jotai";

import { apiClient } from "@/api/apiClient";
import { useReportError } from "@/components/dialogs/use-report-error";
import { ElectionBoard } from "@/features/election-boards/types";

import { authAtom } from "../../auth/atoms";

const updateConstituenciesList = async (
  token: string,
  board: ElectionBoard,
  constituencies: number[],
) => {
  return apiClient
    .url(`election-boards/${board.id}`)
    .headers({ Authorization: `Bearer ${token}` })
    .body(
      JSON.stringify({
        constituenciesId: constituencies.map((id) => ({ id })),
      }),
    )
    .patch()
    .res();
};

export function useUpdateConstituenciesListApi() {
  const auth = useAtomValue(authAtom);
  const reportError = useReportError();
  if (auth == null) {
    throw new Error("Auth atom is null");
  }
  return useMutation({
    mutationKey: ["updateConstituenciesList", auth.access_token],
    mutationFn: async ({
      board,
      constituencies,
    }: {
      board: ElectionBoard;
      constituencies: number[];
    }) => updateConstituenciesList(auth.access_token, board, constituencies),
    onError: reportError,
  });
}
