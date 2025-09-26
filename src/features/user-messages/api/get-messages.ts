import { useQuery } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import { z } from "zod";

import { apiClient } from "@/api/apiClient";
import { authAtom } from "@/features/auth/atoms";

import { UserMessage } from "../types";

const getMessages = async (token: string) => {
  const response = apiClient
    .url("user-messages")
    .headers({ Authorization: `Bearer ${token}` })
    .get();
  return z.array(UserMessage).parse(await response.json());
};

export function useGetUnreadMessagesApi() {
  const auth = useAtomValue(authAtom);
  if (auth == null) {
    throw new Error("Auth atom is null");
  }
  return useQuery({
    queryKey: ["user-message", auth.access_token],
    queryFn: () => getMessages(auth.access_token),
    throwOnError: true,
  });
}
