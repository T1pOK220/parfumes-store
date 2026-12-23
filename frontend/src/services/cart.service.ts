import api from "../api/axios";
import type { CartItem, Item,CartItemChange } from "../types/cart.types";
export const addToCart = async(data:CartItem)=>{
    const response = await api.post("/cart/item",{...data})
    return response.data;
}
export const getCart = async ():Promise<Item[]>=>{
    const response = await api.get("/cart");
    return response.data.cartItems;
}
export const changeQuantity = async (data:CartItemChange)=>{
    try{
           const response = await api.patch("/cart/item",{...data});
    return response.data;
    }
    catch(err){
        console.log(err);

    }
}
export const deleteFromCart = async (id:number)=>{
    const response = await api.delete(`/cart/item/${id}`);
     return response.data;
}