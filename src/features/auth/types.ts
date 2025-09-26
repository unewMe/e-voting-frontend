import { z } from "zod";

export enum UserRole {
  Administrator = "administrator",
  BoardMember = "board-member",
  Voter = "voter",
}

export const LoginResponse = z.object({
  roles: z.array(z.nativeEnum(UserRole)),
  access_token: z.string(),
});

export type LoginResponse = z.infer<typeof LoginResponse>;
