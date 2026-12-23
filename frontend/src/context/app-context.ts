import { createContext } from "react";
import type { AppContextType } from "./app-context.types";

export const AppContext = createContext<AppContextType | undefined>(
  undefined
);