import { useAtom } from "jotai";
import React from "react";
import { FaSignOutAlt } from "react-icons/fa";

import { Button } from "@/components/ui/button";

import { authAtom } from "../atoms";

export const LogoutButton: React.FC = () => {
  const [authState, setAuthState] = useAtom(authAtom);
  const isAuthenticated = authState !== null;

  if (!isAuthenticated) {
    return null;
  }

  const logout = () => setAuthState(null);

  return (
    <Button
      variant="ghost"
      className="flex items-center space-x-2 text-gray-600"
      onClick={logout}
    >
      <span>Wyloguj się</span>
      <FaSignOutAlt />
    </Button>
  );
};
