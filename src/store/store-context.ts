import { createContext, type Dispatch } from "react";

import type { Action, State } from "./types";

export type StoreContextType = {
  state: State;
  dispatch: Dispatch<Action>;
};

export const StoreContext = createContext<StoreContextType | undefined>(
  undefined
);
