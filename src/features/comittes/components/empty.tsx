import {
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Candidate } from "@/features/votes/types";

import { SmallCandidateTable } from "./small-table";

export function CommitteesEmpty({ candidate }: { candidate: Candidate }) {
  return (
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Przypisanie komitetu</DialogTitle>
        <DialogDescription>
          <SmallCandidateTable candidate={candidate} />
          <p>Brak komitetów wyborczych. Wysłano zgłoszenie do administratora</p>
        </DialogDescription>
      </DialogHeader>
    </DialogContent>
  );
}
