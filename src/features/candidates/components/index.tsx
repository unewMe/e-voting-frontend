import { useNavigate } from "react-router-dom";

import { CustomDialogOverlay } from "@/components/dialogs/dialog-overlay";
import { NotImplementedButton } from "@/components/not-impl-button";
import { Dialog } from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { CandidatesRepository } from "../api";
import { CandidateWithCommitte } from "../types";
import { ComitteCell } from "./comitee-cell";

function CandidateTableRow({
  candidate,
}: {
  candidate: CandidateWithCommitte;
}) {
  return (
    <TableRow className="hover:bg-gray-50">
      <TableCell className="font-medium">{candidate.firstName}</TableCell>
      <TableCell> {candidate.lastName}</TableCell>
      <TableCell>
        <ComitteCell value={candidate} />{" "}
      </TableCell>
      <TableCell>
        <div className="flex space-x-2">
          <NotImplementedButton label="Szczegóły" />
          <NotImplementedButton label="Edycja" />
          <NotImplementedButton label="Usuwanie" />
        </div>
      </TableCell>
    </TableRow>
  );
}

function CandidatesTable({
  candidates,
}: {
  candidates: CandidateWithCommitte[];
}) {
  return (
    <div className="flex flex-col items-center">
      <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0">
        Kandydaci
      </h2>
      <div>
        <NotImplementedButton label="Dodaj kandydata" />
      </div>
      <div className="p-4">
        <Table className="border border-gray-300">
          <TableHeader className="bg-gray-100">
            <TableRow>
              <TableHead>Imię</TableHead>
              <TableHead>Nazwisko</TableHead>
              <TableHead>Komitet wyborczy</TableHead>
              <TableHead>Akcja</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {candidates.map((candidate) => (
              <Dialog key={candidate.id}>
                <CandidateTableRow key={candidate.id} candidate={candidate} />
              </Dialog>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export function ManageCandidatesPage() {
  const navigate = useNavigate();
  const { data: candidates, isLoading } =
    CandidatesRepository.useGetCandidatesApi();
  if (isLoading || candidates === undefined) {
    return <div>Loading...</div>;
  }
  return (
    <CustomDialogOverlay
      onCloseDialog={() => {
        return navigate("/");
      }}
    >
      <CandidatesTable candidates={candidates} />
    </CustomDialogOverlay>
  );
}
