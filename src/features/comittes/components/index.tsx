import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useSetAtom } from "jotai";
import { useCallback } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { dialogStateAtom } from "@/components/dialogs/dialog-overlay";
import { Button } from "@/components/ui/button";
import {
  DialogClose,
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
import { CandidatesRepository } from "@/features/candidates/api";

import {
  CandidateWithCommitte,
  ElectionCommittee,
} from "../../candidates/types";
import { ElectionComitteRepository } from "../api";
import { CommitteesEmpty } from "./empty";
import { ComiteesSelect } from "./select";
import { SmallCandidateTable } from "./small-table";

const formSchema = z.object({
  comitteeId: z.literal("BRAK").or(z.coerce.number()),
});

function ComitteDialog({
  candidate,
  list,
}: {
  candidate: CandidateWithCommitte;
  list: ElectionCommittee[];
}) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
      comitteeId: candidate.electionCommittee?.id ?? list[0]?.id ?? "BRAK",
    },
  });
  const dispatchDialogState = useSetAtom(dialogStateAtom);
  const { mutateAsync } = CandidatesRepository.useUpdateCommitteeLinkApi();
  const queryClient = useQueryClient();

  const onSubmit = useCallback(async (data: z.infer<typeof formSchema>) => {
    await mutateAsync(
      {
        candidate,
        committeeId: data.comitteeId,
      },
      {
        async onSuccess() {
          dispatchDialogState({
            type: "open-success",
            message: "Pomyslnie wykonano operację.",
          });
          await queryClient.invalidateQueries({ queryKey: ["candidates"] });
        },
      },
    );
  }, []);

  const onCancel = useCallback(() => {
    dispatchDialogState({
      type: "open-error",
      message: " Anulowano operację",
    });
  }, []);

  if (list.length === 0) {
    return <CommitteesEmpty candidate={candidate} />;
  }

  return (
    <DialogContent>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Przypisanie komitetu</DialogTitle>
          </DialogHeader>

          <DialogDescription className="space-y-4">
            <SmallCandidateTable candidate={candidate} />
            <FormField
              control={form.control}
              name="comitteeId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Wybierz komitet wyborczy</FormLabel>
                  <ComiteesSelect field={field} list={list} />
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
                </Button>
              </DialogClose>
            </div>
          </DialogDescription>
        </form>
      </Form>
    </DialogContent>
  );
}

export function CommiteeView({
  candidate,
}: {
  candidate: CandidateWithCommitte;
}) {
  const { data, isLoading } = ElectionComitteRepository.useGetCommiteesApi();
  if (isLoading || data === undefined) {
    return <div>Ładowanie...</div>;
  }
  return <ComitteDialog candidate={candidate} list={data} />;
}
