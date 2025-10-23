import { createContext } from "react";

export const TotalPlayersContext = createContext({
  totalPlayersAmount: 0,
  setTotalPlayersAmount: () => {},
});