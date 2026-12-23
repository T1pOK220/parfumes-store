export interface User {
  id: number;
  email: string;
  role: string;
}

export interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  isAuthorized:boolean;
  setIsAuthorized:(isAuthorized: boolean)=>void;
  token: string|null;
  setToken:(token:string)=>void;
  saveToken:(token:string|null)=>void;
  logOut:()=>void;
}
