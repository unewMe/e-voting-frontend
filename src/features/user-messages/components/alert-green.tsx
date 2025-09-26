import React from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export function AlertGreen({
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
      variant="default"
      className="flex items-center justify-between gap-6 bg-green-500 text-white"
    >
      <div>
        <AlertTitle>Info:</AlertTitle>
        <AlertDescription>{message}</AlertDescription>
      </div>
      <Button
        variant="ghost"
        color="white"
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
