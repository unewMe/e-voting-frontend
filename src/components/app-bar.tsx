import { Link } from "react-router-dom";

import logo from "@/assets/logo.png";
import { LogoutButton } from "@/features/auth/components/logout-button";
import { cn } from "@/lib/utils";

export function AppBar() {
  return (
    <>
      <header
        className={cn(
          "flex items-center justify-between border-b bg-white px-4 py-2 shadow-sm",
        )}
      >
        <div className="flex items-center space-x-2">
          <img src={logo} alt="Logo" className="h-6 w-6" />
          <span className="text-lg font-semibold">
            <Link to={"/"}>mGłosowanie</Link>
          </span>
        </div>

        <LogoutButton />
      </header>
    </>
  );
}
