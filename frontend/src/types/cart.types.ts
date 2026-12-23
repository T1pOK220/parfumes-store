export interface CartItem{
    parfumeId:number;
    quantity?:number;
}
export interface Item{
    id:number
    image_url:string;
    brand:string;
    name:string;
    quantity:number;
    price:number;
    cart_item_id:number,
}
export interface CartItemChange{
    parfumeId:number;
    quantity?:number;
    cartItemId:number
}