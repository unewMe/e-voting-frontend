import { useMutation } from "@tanstack/react-query";
import { useAtomValue } from "jotai";

import { apiClient } from "@/api/apiClient";
import { useReportError } from "@/components/dialogs/use-report-error";
import { Candidate } from "@/features/votes/types";

import { authAtom } from "../../auth/atoms";

const updateCommitteeLink = async (
  token: string,
  candidate: Candidate,
  committeeId: number | "BRAK",
) => {
  return apiClient
    .url(`candidates/${candidate.id}/committee`)
    .headers({ Authorization: `Bearer ${token}` })
    .json({ electionCommitteeId: committeeId === "BRAK" ? null : committeeId })
    .patch()
    .res();
};

export function useUpdateCommitteeLinkApi() {
  const auth = useAtomValue(authAtom);
  const reportError = useReportError();
  if (auth == null) {
    throw new Error("Auth atom is null");
  }
  return useMutation({
    mutationKey: ["updateCommitteeLink", auth.access_token],
    mutationFn: async ({
      candidate,
      committeeId,
    }: {
      candidate: Candidate;
      committeeId: number | "BRAK";
    }) => await updateCommitteeLink(auth.access_token, candidate, committeeId),
    throwOnError: true,
    onError: reportError,
    retry: false,
  });
}
