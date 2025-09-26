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

import { ConstituencyRepository } from "../api";
import { Constituency } from "../types";
import { ConstituencySelect } from "./constituency-select";

const formSchema = z.object({
  constituencyId: z.coerce.number(),
});

function PickConstituencyDialog({
  allConstriuencies,
  matherElectionBoard,
}: {
  matherElectionBoard: ElectionBoard;
  allConstriuencies: Constituency[];
}) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      constituencyId: allConstriuencies[0]?.id ?? "BRAK",
    },
  });
  const dispatchDialogState = useSetAtom(dialogStateAtom);
  const { mutateAsync } =
    ElectionBoardsRepository.useUpdateConstituenciesListApi();

  const onSubmit = useCallback(async (data: z.infer<typeof formSchema>) => {
    const constituency = allConstriuencies.find(
      (it) => it.id === data.constituencyId,
    );
    if (constituency == null) {
      return dispatchDialogState({
        type: "open-error",
        message: "Nie znaleziono okręgu",
      });
    }
    await mutateAsync({
      board: matherElectionBoard,
      constituencies: [...matherElectionBoard.constituencies, constituency].map(
        (it) => it.id,
      ),
    });
    dispatchDialogState({
      type: "open-success",
      message: "Pomyślnie dodano okręg",
    });
  }, []);

  const onCancel = useCallback(() => {
    dispatchDialogState({
      type: "open-error",
      message: "Anulowano operację",
    });
  }, []);

  if (allConstriuencies.length === 0) {
    return (
      <div>
        Brak utworzonych okręgów.{" "}
        <div className="group relative">
          <Button variant={"link"} style={{ color: "#31CDF0" }} disabled={true}>
            Kliknij aby dodać {">"}
          </Button>
          <div className="absolute bottom-full mb-2 hidden w-max rounded bg-gray-700 p-2 text-sm text-white group-hover:block">
            Nie zaimplementowane
          </div>
        </div>
      </div>
    );
  }

  return (
    <DialogContent>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Dodaj okrąg do komisji</DialogTitle>
          </DialogHeader>

          <DialogDescription className="space-y-4">
            <FormField
              control={form.control}
              name="constituencyId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nr okręgu - nazwa - rodzaj głosowania</FormLabel>
                  <ConstituencySelect field={field} list={allConstriuencies} />
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex flex-col space-y-2 pt-4">
              <DialogClose>
                <Button variant="secondary" type="submit" className="w-full">
                  Dodaj okręg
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

export function NewConstituencyDialog({
  matherElectionBoard,
}: {
  matherElectionBoard: ElectionBoard;
}) {
  const { data: constrituencies, isLoading } =
    ConstituencyRepository.useGetConstituenciesApi();
  const navigate = useNavigate();

  if (isLoading || constrituencies === undefined) {
    return <div>Loading...</div>;
  }
  return (
    <CustomDialogOverlay
      onCloseDialog={() => {
        return navigate("/");
      }}
    >
      <PickConstituencyDialog
        matherElectionBoard={matherElectionBoard}
        allConstriuencies={constrituencies}
      />
    </CustomDialogOverlay>
  );
}
