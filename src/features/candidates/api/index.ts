import { useGetCandidatesApi } from "./get-candidates";
import { useUpdateCommitteeLinkApi } from "./update-commitee-link";

export const CandidatesRepository = {
  useGetCandidatesApi,
  useUpdateCommitteeLinkApi,
} as const;
