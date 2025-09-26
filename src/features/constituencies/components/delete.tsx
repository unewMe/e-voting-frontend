/* eslint-disable no-alert */
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { ElectionBoardsRepository } from "@/features/election-boards/api";
import { ElectionBoard } from "@/features/election-boards/types";

import { Constituency } from "../types";

export function DeleteConstituencyButton({
  board,
  constituency,
}: {
  board: ElectionBoard;
  constituency: Constituency;
}) {
  const navigate = useNavigate();
  const { mutateAsync: updateConstituencies } =
    ElectionBoardsRepository.useUpdateConstituenciesListApi();
  const handleDelete = () => {
    if (
      window.confirm(
        `Czy na pewno chcesz usunąć przypisanie do okręgu nr ${board.number}`,
      )
    ) {
      return updateConstituencies(
        {
          board,
          constituencies: board.constituencies
            .filter((c) => c.id !== constituency.id)
            .map((it) => it.id),
        },
        {
          onSuccess: () => {
            return navigate("/");
          },
        },
      );
    }
  };

  return (
    <Button variant="destructive" onClick={handleDelete}>
      Usuwanie
    </Button>
  );
}
