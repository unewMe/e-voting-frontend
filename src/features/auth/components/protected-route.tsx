import { useAtomValue } from "jotai";
import { Navigate } from "react-router-dom";

import { authAtom } from "../atoms";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const auth = useAtomValue(authAtom);

  if (auth == null) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
