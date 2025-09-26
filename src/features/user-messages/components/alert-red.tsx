import React from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export function AlertRed({
  message,
  onClose,
}: {
  message: string;
  onClose: () => void;
}) {
  const [show, setShow] = React.useState(true);
  if (!show) {
    return null;
  }
  return (
    <Alert
      variant="destructive"
      className="flex items-center justify-between gap-6 bg-red-500 text-white"
    >
      <div>
        <AlertTitle>Alert:</AlertTitle>
        <AlertDescription>{message}</AlertDescription>
      </div>
      <Button
        variant="ghost"
        className="text-white"
        onClick={() => {
          setShow(false);
          return onClose();
        }}
      >
        &times;
      </Button>
    </Alert>
  );
}
