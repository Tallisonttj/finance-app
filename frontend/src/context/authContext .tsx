"use client";
import { getLocaleStorage } from "@/utils/authSotarage";
import {
  createContext,
  ReactNode,
  useContext,
  useState,
} from "react";

type authType = {
  token:string | null
  id:string | null
}

type authToken = {
  authToken:authType
  setAuthToken: ({}:authType) => void;
};



export const AuthContext = createContext<authToken | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [authToken, setAuthToken] = useState<authType>({
     token: getLocaleStorage().token,
     id: getLocaleStorage().id
    }
  );
  return (
    <AuthContext.Provider value={{authToken, setAuthToken}}>
      {children}
    </AuthContext.Provider>
  );
};
export const useAuth = () => useContext(AuthContext);
