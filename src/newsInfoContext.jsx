import { createContext, useState } from "react";

export const NewsInfoContext = createContext(undefined);

export function NewsInfoProvider({ children }) {
  const [info, setInfo] = useState({});
  return (
    <NewsInfoContext.Provider value={{ info, setInfo }}>
      {children}
    </NewsInfoContext.Provider>
  );
}
