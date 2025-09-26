import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

import { ElectionBoard } from "../types";

function ListButton({ value }: { value: ElectionBoard }) {
  return (
    <Button variant="secondary">
      <Link to={`/constituencies/${value.id}`}>Lista</Link>
    </Button>
  );
}

export function ConstituenciesCell({ value }: { value: ElectionBoard }) {
  return (
    <span className="flex items-center">
      <ListButton value={value} /> ({value.constituencies.length})
    </span>
  );
}
