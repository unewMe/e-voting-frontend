import { useAtomValue } from "jotai";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { authAtom } from "@/features/auth/atoms";
import { UserRole } from "@/features/auth/types";

export function RolesPage() {
  const auth = useAtomValue(authAtom);
  const isVoter = auth?.roles.includes(UserRole.Voter) ?? false;
  const isCommissionMember =
    auth?.roles.includes(UserRole.BoardMember) ?? false;
  const isAdmin = auth?.roles.includes(UserRole.Administrator) ?? false;
  const isEmpty = !isVoter && !isCommissionMember && !isAdmin;
  return (
    <div className="flex flex-col items-center">
      <h1 className="mb-8 text-lg font-semibold">Wybierz role</h1>
      <div className="flex space-x-4">
        {isVoter && (
          <Button variant="destructive">
            <Link to="/voting-cards">Wyborca</Link>
          </Button>
        )}
        {isCommissionMember && (
          <Button variant="destructive">
            <Link to="/board-member">Członek komisji</Link>
          </Button>
        )}
        {isAdmin && (
          <Button variant="destructive">
            <Link to="/admin">Administrator</Link>
          </Button>
        )}
        {isEmpty && <p>Brak dostępnych ról</p>}
      </div>
    </div>
  );
}
