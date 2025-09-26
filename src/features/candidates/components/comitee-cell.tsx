import { Button } from "@/components/ui/button";
import { DialogTrigger } from "@/components/ui/dialog";
import { CommiteeView } from "@/features/comittes/components";

import { CandidateWithCommitte } from "../types";

function EditButton({ value }: { value: CandidateWithCommitte }) {
  return (
    <>
      <DialogTrigger>
        <Button variant="link" style={{ color: "#31CDF0" }}>
          Edytuj {">"}
        </Button>
      </DialogTrigger>
      <CommiteeView candidate={value} />
    </>
  );
}

export function ComitteCell({ value }: { value: CandidateWithCommitte }) {
  return (
    <span className="flex items-center">
      {value.electionCommittee?.name ?? "Brak"} <EditButton value={value} />
    </span>
  );
}
