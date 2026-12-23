export interface RegistrationBody {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
}

export interface LoginBody {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  message:string;
}
export interface User {
    first_name: string;
    last_name: string;
    email: string;
    role:string;
}
export interface RegistrationResponse{
    user:User;
    message:string;
}