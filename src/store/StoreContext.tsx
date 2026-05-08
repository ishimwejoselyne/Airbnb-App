// src/store/StoreContext.tsx

import {
    createContext,
    useContext,
    useReducer,
    type ReactNode,
  } from "react";
  
  import { initialState, reducer } from "./reducer";
  import type { Action, State } from "./types";
  
  type StoreContextType = {
    state: State;
    dispatch: React.Dispatch<Action>;
  };
  
  const StoreContext = createContext<StoreContextType | undefined>(
    undefined
  );
  
  type StoreProviderProps = {
    children: ReactNode;
  };
  
  export const StoreProvider = ({
    children,
  }: StoreProviderProps) => {
    const [state, dispatch] = useReducer(reducer, initialState);
  
    return (
      <StoreContext.Provider value={{ state, dispatch }}>
        {children}
      </StoreContext.Provider>
    );
  };
  
  export const useStore = () => {
    const context = useContext(StoreContext);
  
    if (!context) {
      throw new Error(
        "useStore must be used within a StoreProvider"
      );
    }
  
    return context;
  };