import { useAtomValue } from "jotai";
import { Navigate } from "react-router-dom";

import { ProtectedRoute } from "@/features/auth/components/protected-route";

import { authAtom } from "../../auth/atoms";
import { UserRole } from "../../auth/types";
import { Error403 } from "./error-403";

function OnlyRoleRoute({
  children,
  role,
}: {
  children: React.ReactNode;
  role: UserRole;
}) {
  const auth = useAtomValue(authAtom);

  if (auth == null) {
    return <Navigate to="/login" replace />;
  }

  if (!auth.roles.includes(role)) {
    return <Error403 />;
  }

  return children;
}

export function OnlyRoleProtectedRoute({
  children,
  role,
}: {
  children: React.ReactNode;
  role: UserRole;
}) {
  return (
    <ProtectedRoute>
      <OnlyRoleRoute role={role}>{children}</OnlyRoleRoute>;
    </ProtectedRoute>
  );
}
