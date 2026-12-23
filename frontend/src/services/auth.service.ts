import api from "../api/axios";
import type { RegistrationBody,RegistrationResponse,AuthResponse,LoginBody } from "../types/auth.types";
export const registration = async (data:RegistrationBody):Promise<RegistrationResponse>=>{
    const response = await api.post("/auth/register",data);
    return response.data;
}
export const login = async (data:LoginBody):Promise<AuthResponse>=>{
    const response = await api.post("/auth/login",data);
    return response.data;
}