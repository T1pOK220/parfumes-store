import api from "../api/axios";
import type { FilterSchema } from "../schemas/filter.schema";
import type { Parfume } from "../types/parfumes.types";
export const getParfumes = async():Promise<Parfume[]>=> {
    const response = await api.get("/parfumes");
    return response.data.items
}
export const filterParfumes = async(filters:FilterSchema):Promise<Parfume[]>=> {
    const response = await api.get("/parfumes/filter",{
    params: filters,
    paramsSerializer: { indexes: null },
  });
    return response.data.items
}
