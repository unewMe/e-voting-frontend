import { z } from "zod";

export enum VotingType {
  CommuneHead = "wojt",
  Mayor = "burmistrz",
  CityMayor = "prezydent-miasta",
  President = "prezydent",
  MunicipalCouncil = "rada-gminy",
  CityCouncil = "rada-miasta",
  UrbanDistrictCouncil = "rada-powiatu",
  DistrictCouncil = "rada-dzielnicy",
  RegionalAssembly = "sejmik-wojewodztwa",
}

export const VotingCard = z.object({
  id: z.number(),
  year: z.number(),
  votingType: z.nativeEnum(VotingType).or(
    z
      .string()
      .startsWith("'")
      .endsWith("'")
      .transform((value) => value.slice(1, -1))
      .pipe(z.nativeEnum(VotingType)),
  ),
  instriuctions: z.string(),
  title: z.string(),
  hasVoted: z.boolean(),
});

export type VotingCard = z.infer<typeof VotingCard>;
