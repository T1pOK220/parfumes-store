import { useState,useEffect, useCallback } from "react";
import { AppContext } from "./app-context";
import type { User } from "./app-context.types";
import {setUnauthorizedHandler,getToken} from "../api/axios"
interface Props {
  children: React.ReactNode;
}

export function AppProvider({ children }: Props) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthorized,setIsAuthorized] = useState<boolean>(
    localStorage.getItem("isAuthorized") === "true"
  );
  const [token,setToken]=useState<string|null>(localStorage.getItem("token"));
  const saveToken = (token:string|null)=>{
    if(token){
        localStorage.setItem("token",token);
        setToken(token);
        setIsAuthorized(true);
        localStorage.setItem("isAuthorized","true");
    }else localStorage.removeItem("token");
  }
  const logOut = useCallback(()=>{
    setToken(null);
    setIsAuthorized(false);
    localStorage.removeItem("token");
    localStorage.removeItem("isAuthorized");
  }, [setToken, setIsAuthorized])
  useEffect(() => {
  setUnauthorizedHandler(logOut);
  getToken(()=>token)
  }, [logOut,token]);
  return (
    <AppContext.Provider value={{ user, setUser,isAuthorized,setIsAuthorized,token,setToken,saveToken,logOut}}>
      {children}
    </AppContext.Provider>
  );
}