import { zodResolver } from "@hookform/resolvers/zod";
import { DialogClose } from "@radix-ui/react-dialog";
import { useSetAtom } from "jotai";
import { useCallback } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { z } from "zod";

import {
  CustomDialogOverlay,
  dialogStateAtom,
} from "@/components/dialogs/dialog-overlay";
import { Button } from "@/components/ui/button";
import {
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { ElectionBoardsRepository } from "@/features/election-boards/api";
import { ElectionBoard } from "@/features/election-boards/types";

import { Constituency } from "../types";
import { BoardsSelect } from "./board-select";

const formSchema = z.object({
  boardId: z.coerce.number(),
});

function ConstituencyDialog({
  constituency,
  allBoards,
  matherElectionBoard,
}: {
  constituency: Constituency;
  allBoards: ElectionBoard[];
  matherElectionBoard: ElectionBoard;
}) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
      boardId: matherElectionBoard.id ?? "BRAK",
    },
  });
  const dispatchDialogState = useSetAtom(dialogStateAtom);
  const { mutateAsync } =
    ElectionBoardsRepository.useUpdateConstituenciesListApi();

  const onSubmit = useCallback(async (data: z.infer<typeof formSchema>) => {
    if (data.boardId === matherElectionBoard.id) {
      return dispatchDialogState({
        type: "open-error",
        message: "Już jesteś przypisany do tego okręgu",
      });
    }
    const board = allBoards.find((it) => it.id === data.boardId);
    if (board === undefined) {
      return dispatchDialogState({
        type: "open-error",
        message: "Nie znaleziono okręgu o danym ID",
      });
    }
    await mutateAsync({
      board: matherElectionBoard,
      constituencies: matherElectionBoard.constituencies
        .filter((c) => c.id !== constituency.id)
        .map((it) => it.id),
    });
    await mutateAsync({
      board,
      constituencies: [...board.constituencies, constituency].map(
        (it) => it.id,
      ),
    });
    dispatchDialogState({
      type: "open-success",
      message: "Pomyślnie przypisano okręg",
    });
  }, []);

  const onCancel = useCallback(() => {
    dispatchDialogState({
      type: "open-error",
      message: "Anulowano operację",
    });
  }, []);

  if (allBoards.length === 0) {
    return <div>EMPTY</div>;
  }

  return (
    <DialogContent>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Edytuj przypisanie</DialogTitle>
          </DialogHeader>

          <DialogDescription className="space-y-4">
            <FormField
              control={form.control}
              name="boardId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nr okręgu</FormLabel>
                  <BoardsSelect field={field} list={allBoards} />
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex flex-col space-y-2 pt-4">
              <DialogClose>
                <Button variant="secondary" type="submit" className="w-full">
                  Zapisz zmiany
                </Button>
              </DialogClose>

              <DialogClose>
                <Button
                  variant="destructive"
                  type="button"
                  className="w-full"
                  onClick={onCancel}
                >
                  Anuluj
                </Button>{" "}
              </DialogClose>
            </div>
          </DialogDescription>
        </form>
      </Form>
    </DialogContent>
  );
}

export function ConstituenciesEditDialog({
  constituency,
  matherElectionBoard,
}: {
  constituency: Constituency;
  matherElectionBoard: ElectionBoard;
}) {
  const { data: boards, isLoading } =
    ElectionBoardsRepository.useGetElectionBoardsApi();
  const navigate = useNavigate();

  if (isLoading || boards === undefined) {
    return <div>Loading...</div>;
  }
  return (
    <CustomDialogOverlay
      onCloseDialog={() => {
        return navigate("/");
      }}
    >
      <ConstituencyDialog
        constituency={constituency}
        allBoards={boards}
        matherElectionBoard={matherElectionBoard}
      />
    </CustomDialogOverlay>
  );
}
