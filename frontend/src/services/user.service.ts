import api from "../api/axios";
import type { UpdateUserSchema } from "../schemas/updateUser.schema";
import type { User } from "../types/auth.types";
export const getUser = async ():Promise<User>=>{
    const response = await api.get("/user/me");
    return response.data.user;
}
export const changeInfo = async (data:UpdateUserSchema):Promise<User>=>{
    const response = await api.patch("/user/me",{...data});
    return response.data.updatedUser;
}
