import { useAtom } from "jotai";
import { atomWithReducer } from "jotai/utils";
import React, { ReactNode } from "react";

import { Button } from "../ui/button";

enum DialogState {
  none,
  succes,
  error,
  errorRepeating,
}

interface State {
  dialogMode: DialogState;
  message: string;
}

export type Action =
  | { type: "open-success"; message: string }
  | { type: "open-error"; message: string }
  | { type: "open-error-repeating"; message: string }
  | { type: "close" };

const dialogStateReducer = (_: State, action: Action): State => {
  switch (action.type) {
    case "open-success":
      return {
        dialogMode: DialogState.succes,
        message: action.message,
      };
    case "open-error":
      return {
        dialogMode: DialogState.error,
        message: action.message,
      };
    case "close":
      return {
        dialogMode: DialogState.none,
        message: "",
      };
    case "open-error-repeating":
      return {
        dialogMode: DialogState.errorRepeating,
        message: action.message,
      };
  }
};

export const dialogStateAtom = atomWithReducer(
  {
    dialogMode: DialogState.none,
    message: "",
  },
  dialogStateReducer,
);

interface DialogOverlayProps {
  children: ReactNode;
  onCloseDialog: () => void;
}

export const CustomDialogOverlay: React.FC<DialogOverlayProps> = ({
  children,
  onCloseDialog,
}) => {
  const [state, dispatch] = useAtom(dialogStateAtom);

  const onClick = React.useCallback(() => {
    dispatch({ type: "close" });
    onCloseDialog();
  }, [dispatch, onCloseDialog]);

  const { dialogMode, message } = state;
  if (dialogMode === DialogState.none) {
    return <>{children}</>;
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-75">
      {children}
      <div
        role="dialog"
        id="radix-:rd:"
        aria-describedby="radix-:rf:"
        aria-labelledby="radix-:re:"
        data-state="open"
        className="fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:max-w-md sm:rounded-lg"
        tabIndex={-1}
        style={{ pointerEvents: "auto" }}
      >
        <p
          className={`p-8 text-center text-lg font-semibold ${
            dialogMode === DialogState.error ||
            dialogMode === DialogState.errorRepeating
              ? "text-red-600"
              : "text-green-600"
          }`}
        >
          {message}
        </p>
        {dialogMode !== DialogState.errorRepeating && (
          <Button variant="secondary" onClick={onClick}>
            Powrót
          </Button>
        )}
      </div>
    </div>
  );
};
