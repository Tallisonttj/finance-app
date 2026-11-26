"use client";
import {
  createContext,
  ReactNode,
  useContext,
  useState,
} from "react";

type Token = {
  token: string;
  setToken: (t: string) => void;
  id: string;
  setId: (e: string) => void;
};

export const TOKEN_KEY = "tokenbackend";
export const ID_KEY = "idbackend";

export const AuthContext = createContext<Token | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState(() =>
    typeof window !== "undefined"
      ? (localStorage.getItem(TOKEN_KEY) as string)
      : "",
  );
  const [id, setId] = useState(() =>
    typeof window !== "undefined"
      ? (localStorage.getItem(ID_KEY) as string)
      : "",
  );

  return (
    <AuthContext.Provider value={{ token, setToken, id, setId }}>
      {children}
    </AuthContext.Provider>
  );
};
export const useAuth = () => useContext(AuthContext);
