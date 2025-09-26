import { useParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ElectionBoardsRepository } from "@/features/election-boards/api";

import { ElectionBoard } from "../../election-boards/types";
import { Constituency } from "../types";
import { DeleteConstituencyButton } from "./delete";
import { ConstituenciesEditDialog } from "./edit-dialog";
import { NewConstituencyDialog } from "./new-dialog";

function ConstituencyTableRow({
  board,
  constituency,
}: {
  board: ElectionBoard;
  constituency: Constituency;
}) {
  return (
    <TableRow className="hover:bg-gray-50">
      <TableCell className="font-medium">{board.number}</TableCell>
      <TableCell>{constituency.constituencyNumber}</TableCell>
      <TableCell>{constituency.name}</TableCell>
      <TableCell>{constituency.votingType}</TableCell>
      <TableCell>
        <div className="flex space-x-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant={"secondary"}>Edycja</Button>
            </DialogTrigger>
            <ConstituenciesEditDialog
              constituency={constituency}
              matherElectionBoard={board}
            />
          </Dialog>
          <DeleteConstituencyButton board={board} constituency={constituency} />
        </div>
      </TableCell>
    </TableRow>
  );
}

function ConstrituenciesBoardLinkTable({ board }: { board: ElectionBoard }) {
  return (
    <>
      <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0">
        Okręgi wyborcze w komisji numer {board.number}
      </h2>
      <div>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant={"secondary"}>Dodaj Okręg</Button>
          </DialogTrigger>
          <NewConstituencyDialog matherElectionBoard={board} />
        </Dialog>
      </div>
      <div className="p-4">
        <Table className="border border-gray-300">
          <TableHeader className="bg-gray-100">
            <TableRow>
              <TableHead>Nr komisji</TableHead>
              <TableHead>Nr okręgu</TableHead>
              <TableHead>Nazwa okręgu</TableHead>
              <TableHead>Typ głosowania</TableHead>
              <TableHead>Akcja</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {board.constituencies.map((c) => (
              <ConstituencyTableRow key={c.id} constituency={c} board={board} />
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}

export function ConstituenciesListView() {
  const { id } = useParams();
  const { data: board, isLoading } =
    ElectionBoardsRepository.useGetElectionBoardDetail(id ?? "BRAK XD");
  if (isLoading || board === undefined) {
    return <div>Loading...</div>;
  }
  return <ConstrituenciesBoardLinkTable board={board} />;
}
