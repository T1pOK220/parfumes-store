import api from "../api/axios";
import type { Parfume } from "../types/parfumes.types";
export const getFavorites = async ():Promise<Parfume[]>=>{
    const response = await api.get("/favourites"); 
    return response.data.items;
}
export const addToFavorites = async (id:number):Promise<Parfume>=>{
    const response = await api.post("/favourites",{"id":id}); 
    return response.data;
}
export const deleteFromFavorites = async (id:number)=>{
    const response = await api.delete("/favourites",{ data: { id } }); 
    return response.data;
}
export const clearFavorites = async ()=>{
      const response = await api.delete("/favourites"); 
    return response.data;
}