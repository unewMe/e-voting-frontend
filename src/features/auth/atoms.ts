import { atom } from "jotai";

import { LoginResponse } from "./types";

export const authAtom = atom<LoginResponse | null>(null);
