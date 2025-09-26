import { useMutation } from "@tanstack/react-query";

import { useReportError } from "@/components/dialogs/use-report-error";

import { apiClient } from "../../api/apiClient";
import { LoginResponse } from "./types";

interface LoginData {
  pesel: string;
}

const login = async (loginData: LoginData): Promise<LoginResponse> => {
  const response = apiClient.url("auth/login").post(loginData);
  return LoginResponse.parse(await response.json());
};

function useLoginApi() {
  const reportError = useReportError();
  return useMutation<LoginResponse, Error, LoginData>({
    mutationKey: ["login"],
    mutationFn: login,
    onError: reportError,
  });
}

export const AuthRepository = {
  useLoginApi,
} as const;
