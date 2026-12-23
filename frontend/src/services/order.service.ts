import api from "../api/axios";
import {type Orders} from "../types/orders.types";
export const createOrder = async ()=>{
    const response = await api.post("/order");
    return response.data;

}
export const getOrders = async ():Promise<Orders[]>=>{
    const response = await api.get("/orders");
    return response.data.orders;
}