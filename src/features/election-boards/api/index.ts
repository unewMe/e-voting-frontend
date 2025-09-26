import { useGetElectionBoardDetail } from "./get-board-detail";
import { useGetElectionBoardsApi } from "./get-boards";
import { useUpdateConstituenciesListApi } from "./update-constituencies-list";

export const ElectionBoardsRepository = {
  useGetElectionBoardsApi,
  useGetElectionBoardDetail,
  useUpdateConstituenciesListApi,
} as const;
