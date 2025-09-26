import { useQuery } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import { z } from "zod";

import { apiClient } from "@/api/apiClient";

import { authAtom } from "../auth/atoms";
import { Constituency } from "./types";

const getConstituencies = async (token: string) => {
  const response = apiClient
    .url("constituency")
    .headers({ Authorization: `Bearer ${token}` })
    .get();
  return z.array(Constituency).parse(await response.json());
};

function useGetConstituenciesApi() {
  const auth = useAtomValue(authAtom);
  if (auth == null) {
    throw new Error("Auth atom is null");
  }
  return useQuery({
    queryKey: ["constituency", auth.access_token],
    queryFn: () => getConstituencies(auth.access_token),
    throwOnError: true,
  });
}

export const ConstituencyRepository = {
  useGetConstituenciesApi,
};
