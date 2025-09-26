import { NotImplementedButton } from "@/components/not-impl-button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { ElectionBoardsRepository } from "../api";
import { ElectionBoard } from "../types";
import { ConstituenciesCell } from "./constituencies-cell";

function BoardTableRow({ board }: { board: ElectionBoard }) {
  return (
    <TableRow className="hover:bg-gray-50">
      <TableCell className="font-medium">{board.number}</TableCell>
      <TableCell>
        <ConstituenciesCell value={board} />
      </TableCell>
      <TableCell>{board.address}</TableCell>
      <TableCell>
        <div className="flex space-x-2">
          <NotImplementedButton label="Edycja" />
          <NotImplementedButton label="Usuwanie" />
        </div>
      </TableCell>
    </TableRow>
  );
}

function BoardsTable({ boards }: { boards: ElectionBoard[] }) {
  return (
    <>
      <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0">
        Komisje wyborcze
      </h2>
      <div>
        <NotImplementedButton label="Dodaj komisje" />
      </div>
      <div className="p-4">
        <Table className="border border-gray-300">
          <TableHeader className="bg-gray-100">
            <TableRow>
              <TableHead>Nr komisji</TableHead>
              <TableHead>Okręgi (liczba)</TableHead>
              <TableHead>Adres</TableHead>
              <TableHead>Akcja</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {boards.map((board) => (
              <BoardTableRow key={board.id} board={board} />
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}

export function ManageBoardsPage() {
  const { data: boards, isLoading } =
    ElectionBoardsRepository.useGetElectionBoardsApi();
  if (isLoading || boards === undefined) {
    return <div>Loading...</div>;
  }
  if (boards.length === 0) {
    return (
      <>
        <div className="py-4 text-center font-bold text-gray-500">
          Brak komisji wyborczych
        </div>
        <div>
          <NotImplementedButton label="Dodaj komisje" />
        </div>
      </>
    );
  }
  return <BoardsTable boards={boards} />;
}
