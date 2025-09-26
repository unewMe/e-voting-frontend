import { BackendError } from "@/types";

import { Button } from "./ui/button";

export function ErrorFallbackUI({
  error,
  resetErrorBoundary,
}: {
  error: Error;
  resetErrorBoundary: () => void;
}) {
  const errorParse = BackendError.safeParse(error.message);
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-4 text-center">
      <h1 className="mb-4 text-2xl font-bold text-red-600">
        Ups! Coś poszło nie tak:{" "}
        {errorParse.success ? errorParse.data.message : error.message}
      </h1>
      <Button onClick={resetErrorBoundary}>Odśwież stronę</Button>
    </div>
  );
}
