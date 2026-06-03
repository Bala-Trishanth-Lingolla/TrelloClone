import { createContext, useContext, useEffect, useState } from "react";
import initialData from "../data";

const BoardContext = createContext();

export const BoardProvider = ({ children }) => {
  const [boards, setBoards] = useState(() => {
    const saved = localStorage.getItem("boards");

    return saved ? JSON.parse(saved) : initialData;
  });

  useEffect(() => {
    localStorage.setItem(
      "boards",
      JSON.stringify(boards)
    );
  }, [boards]);

  return (
    <BoardContext.Provider
      value={{
        boards,
        setBoards,
      }}
    >
      {children}
    </BoardContext.Provider>
  );
};

export const useBoards = () => {
  return useContext(BoardContext);
};