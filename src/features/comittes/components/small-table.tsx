import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";

import { Candidate } from "../../votes/types";

export function SmallCandidateTable({ candidate }: { candidate: Candidate }) {
  return (
    <div className="w-full pb-4 pt-8">
      <Table>
        <TableBody>
          <TableRow className="hover:bg-gray-50">
            <TableCell className="font-medium">Imię</TableCell>
            <TableCell>{candidate.firstName}</TableCell>
          </TableRow>
          <TableRow className="hover:bg-gray-50">
            <TableCell className="font-medium">Nazwisko</TableCell>
            <TableCell>{candidate.lastName}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
