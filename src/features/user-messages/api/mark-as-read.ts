import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAtomValue } from "jotai";

import { apiClient } from "@/api/apiClient";
import { useReportError } from "@/components/dialogs/use-report-error";
import { authAtom } from "@/features/auth/atoms";

function markAsRead(id: number, token: string) {
  return apiClient
    .url(`user-messages/${id}`)
    .headers({ Authorization: `Bearer ${token}` })
    .body(JSON.stringify({ isRead: true }))
    .patch()
    .res();
}

export function useMarkAsReadApi() {
  const reportError = useReportError();
  const auth = useAtomValue(authAtom);
  const qClient = useQueryClient();
  if (auth == null) {
    throw new Error("Auth atom is null");
  }
  return useMutation({
    mutationKey: ["markAsRead", auth.access_token],
    mutationFn: async (id: number) => markAsRead(id, auth.access_token),
    onSuccess: () => {
      return qClient.invalidateQueries({
        queryKey: ["user-message"],
      });
    },
    onError: reportError,
  });
}
