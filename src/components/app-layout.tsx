import { ErrorBoundary } from "react-error-boundary";
import { Outlet } from "react-router-dom";

import { AppBar } from "@/components/app-bar";
import { cn } from "@/lib/utils";

import { ErrorFallbackUI } from "./error-boundary";

export function AppLayout() {
  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallbackUI}
      onReset={() => window.location.replace("/")}
    >
      <AppBar />

      <div className="flex min-h-[88vh] flex-col items-center justify-center bg-gray-50">
        <Outlet />
      </div>
      <footer
        className={cn("bg-red-400 py-4 text-center text-white shadow-md")}
      >
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Wszelkie prawa zastrzeżone. All
          rights reserved.
        </p>
      </footer>
    </ErrorBoundary>
  );
}
