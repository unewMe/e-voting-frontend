import { useMutation } from "@tanstack/react-query";
import { useAtomValue, useSetAtom } from "jotai";

import { apiClient } from "@/api/apiClient";
import { Action, dialogStateAtom } from "@/components/dialogs/dialog-overlay";
import { useReportError } from "@/components/dialogs/use-report-error";

import { authAtom } from "../auth/atoms";
import { Vote } from "./types";

const makeAVote = async (token: string, vote: Vote) => {
  return apiClient
    .url("vote")
    .headers({ Authorization: `Bearer ${token}` })
    .body(JSON.stringify(vote))
    .post()
    .res();
};

function useMakeAVoteApi() {
  const dispatchDialog = useSetAtom(dialogStateAtom);
  const reportError = useReportError();
  const auth = useAtomValue(authAtom);
  if (auth == null) {
    throw new Error("Auth atom is null");
  }
  return useMutation({
    mutationKey: ["vote", auth.access_token],
    mutationFn: (vote: Vote) => makeAVote(auth.access_token, vote),
    onError: async (_, vote) => {
      const actionObject: Action = {
        type: "open-error-repeating",
        message: "Wystąpił błąd, ponawianie... \n Promimy czekać",
      };
      dispatchDialog(actionObject);
      await new Promise((resolve) => setTimeout(resolve, 3000));
      try {
        await makeAVote(auth.access_token, vote);
        dispatchDialog({
          type: "open-success",
          message: "Głos został oddany pomyślnie",
        });
      } catch (error) {
        reportError(error);
      }
    },
  });
}

export const VoteRepository = {
  useMakeAVoteApi,
} as const;
