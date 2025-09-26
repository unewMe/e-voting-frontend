import { useSetAtom } from "jotai";
import { useCallback } from "react";

import { BackendError } from "@/types";

import { dialogStateAtom } from "./dialog-overlay";

export function useReportError() {
  const dispatch = useSetAtom(dialogStateAtom);
  return useCallback((e: unknown) => {
    if (e instanceof Error) {
      const error = BackendError.safeParse(e.message);
      const message = error.success ? error.data.message : e.message;
      return dispatch({ type: "open-error", message });
    }
  }, []);
}
