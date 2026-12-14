import { createContext, useContext, useState } from "react";

const Ctx = createContext(null);
const KEY = "phishnet_result";

export function ResultProvider({ children }) {
  const [data, setData] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem(KEY));
    } catch {
      return null;
    }
  });

  const save = (value) => {
    setData(value);
    if (value) sessionStorage.setItem(KEY, JSON.stringify(value));
    else sessionStorage.removeItem(KEY);
  };

  return <Ctx.Provider value={{ data, save }}>{children}</Ctx.Provider>;
}

export const useResult = () => useContext(Ctx);