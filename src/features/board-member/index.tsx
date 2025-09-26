import { Link } from "react-router-dom";

import { NotImplementedButton } from "@/components/not-impl-button";
import { Button } from "@/components/ui/button";

export function BoardMemberPage() {
  return (
    <div className="flex flex-col items-center gap-4 p-8">
      <h1 className="text-2xl font-bold">Wybierz obszar zarządzania</h1>
      <div className="mt-6 flex flex-row gap-4">
        <Button variant="destructive">
          <Link to={`/candidates`}>Kandydaci</Link>
        </Button>
        <NotImplementedButton label="inne" />
      </div>
    </div>
  );
}
