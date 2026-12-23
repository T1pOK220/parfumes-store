import "./ParfumeListItem.css";
import { Minus,Plus,X} from "lucide-react";
import type { Item } from "../../types/cart.types";
import type { CartItemChange } from "../../types/cart.types";
import {useChangeQuantity} from "../../hooks/useChangeQuantity"
import {useDeleteFromCart} from "../../hooks/useDeleteFromCart"
function ParfumeListItem ({id,image_url,brand,name,price,quantity,cart_item_id}:Item){
    const {mutate}=useChangeQuantity();
    const {mutateAsync:deleteFromCart}=useDeleteFromCart();
    const change = ({parfumeId,cartItemId,quantity}:CartItemChange)=>{
    mutate({parfumeId,cartItemId,quantity})
}
const deleteCartItem = async (id:number)=>{
    deleteFromCart(id);
}
console.log(cart_item_id)
    const sum:number=quantity*price;
    return (<div className="parfume_list_item">
        <div className="info_container">
            <div className="img_container">
                <img src={image_url} alt="" />
            </div>
            <div className="parfume_info">
                <p>{brand}</p>
                <h4>{name}</h4>
            </div>
        </div>
       <div className="parfume_sum_info"> 
         <div className="change_quantity">
            <Minus size={18} style={{cursor:"pointer"}} onClick={()=>{
                change({parfumeId:id,cartItemId:cart_item_id,quantity:quantity-1})
            }}/>
            <p>{quantity}</p>
            <Plus size={18} style={{cursor:"pointer"}} onClick={()=>{
                change({parfumeId:id,cartItemId:cart_item_id,quantity:quantity+1})
            }}  />
         </div>
         <h3>{sum.toLocaleString("uk-UA")} ₴</h3>
         <X style={{cursor:"pointer"}} onClick={()=>{deleteCartItem(cart_item_id)}} />
        </div>
    </div>)
}
export default ParfumeListItem;