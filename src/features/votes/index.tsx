import { useSetAtom } from "jotai";
import { useCallback, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  CustomDialogOverlay,
  dialogStateAtom,
} from "@/components/dialogs/dialog-overlay";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { VotingCardsRepository } from "../voting-cards/api";
import { VoteRepository } from "./api";
import { CardAssignment, VotingCardDetails } from "./types";

function CandidateTableRow({
  assignment,
  checked,
  onCheckedChange,
}: {
  assignment: CardAssignment;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}) {
  return (
    <TableRow className="hover:bg-gray-50">
      <TableCell className="text-center">
        <Checkbox checked={checked} onCheckedChange={onCheckedChange} />
      </TableCell>
      <TableCell className="font-medium">
        {assignment.candidate.firstName}
      </TableCell>
      <TableCell> {assignment.candidate.lastName}</TableCell>
      <TableCell> {assignment.candidate.party}</TableCell>
      <TableCell className="text-right"> {assignment.numberOnCard}</TableCell>
    </TableRow>
  );
}

function VotingTable({ votingCard }: { votingCard: VotingCardDetails }) {
  const [checkedState, setCheckedState] = useState(
    new Map(
      votingCard.cardAssignment.map((assignment) => [
        assignment.candidate.id,
        false,
      ]),
    ),
  );
  const dispatchDialogState = useSetAtom(dialogStateAtom);
  const { mutateAsync: makeAVote } = VoteRepository.useMakeAVoteApi();
  const navigate = useNavigate();

  const onSaved = useCallback(async () => {
    await makeAVote({
      votingCardId: votingCard.id,
      candidates: votingCard.cardAssignment
        .filter((a) => checkedState.get(a.candidate.id) ?? false)
        .map((a) => a.candidate),
    });
    dispatchDialogState({
      type: "open-success",
      message: "Pomyślnie oddano głos!",
    });
  }, [checkedState, votingCard.cardAssignment]);

  const onCancel = useCallback(async () => {
    dispatchDialogState({
      type: "open-error",
      message: "Anulowano oddawanie głosu.",
    });
  }, []);

  if (votingCard.hasVoted) {
    return (
      <div className="text-center">
        <p className="text-lg font-semibold">You have already voted.</p>
        <Button variant="link" onClick={() => navigate("/")}>
          Go Back
        </Button>
      </div>
    );
  }
  return (
    <>
      <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0">
        {votingCard.title}
      </h2>
      <div className="p-4">
        <Table className="border border-gray-300">
          <TableHeader className="bg-gray-100">
            <TableRow>
              <TableHead className="w-[50px] text-center">Wybór</TableHead>
              <TableHead>Imię</TableHead>
              <TableHead>Nazwisko</TableHead>
              <TableHead>Partia</TableHead>
              <TableHead className="text-right">Nr listy</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {votingCard.cardAssignment.map((assignment) => (
              <CandidateTableRow
                key={assignment.numberOnCard}
                assignment={assignment}
                checked={checkedState.get(assignment.candidate.id) ?? false}
                onCheckedChange={(checked) => {
                  setCheckedState(
                    new Map(checkedState).set(assignment.candidate.id, checked),
                  );
                }}
              />
            ))}
          </TableBody>
        </Table>
        <div className="mt-4 flex justify-center gap-4">
          <Button variant="secondary" onClick={onSaved}>
            Oddaj głos
          </Button>
          <Button variant="destructive" onClick={onCancel}>
            Anuluj
          </Button>
        </div>
      </div>
    </>
  );
}

export function VotingPage() {
  const navigate = useNavigate();

  const { id } = useParams();
  if (id === undefined) {
    throw Error("Id cant be null");
  }

  const votingCardId = parseInt(id, 10);
  const { data: votingCard, isLoading } =
    VotingCardsRepository.useVotingCardDetailsApi(votingCardId);
  if (isLoading || votingCard === undefined) {
    return <div>Loading...</div>;
  }
  return (
    <CustomDialogOverlay
      onCloseDialog={() => {
        return navigate("/");
      }}
    >
      <VotingTable votingCard={votingCard} />
    </CustomDialogOverlay>
  );
}
