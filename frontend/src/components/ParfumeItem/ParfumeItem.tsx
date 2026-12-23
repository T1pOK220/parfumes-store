import type {ParfumeItemProps} from './ParfumeItem.types';
import './Parfumeitem.css';
import {Heart, ShoppingCart} from 'lucide-react';
import { useAddToFavourites } from '../../hooks/useAddToFavorites';
import {useDeleteFromFavorites} from "../../hooks/useDeleteFromFavorites"
import { useAddToCart } from '../../hooks/useAddToCart';
import type { CartItem } from '../../types/cart.types';
function ParfumeItem({id,brand, name, price, imageUrl,isFavorites}: ParfumeItemProps) {
  const { mutateAsync: addToFavorites } = useAddToFavourites();
const { mutateAsync: deleteFromFavorites } = useDeleteFromFavorites();
const {mutateAsync:addToCart}=useAddToCart();
  const addToFavorite = async(id:number)=>{
    await addToFavorites(id)
  }
  const deleteItem = (id:number)=>{
   deleteFromFavorites(id);
  }
  const toCart = async({parfumeId,quantity}:CartItem) =>{
    addToCart({parfumeId,quantity})
  }
  return (
    <div className="parfume-item">
        <div className="parfume-image-container">
          
            <img src={imageUrl}  className="parfume-image" />
            <img
                    className="product-reflection"
                    src={imageUrl}
                    alt=""
                    aria-hidden="true"
                />
          {isFavorites ?  <Heart fill="#641522" color="#641522" className="parfume-heart" onClick={()=>deleteItem(id)} /> : <Heart size={26} color="#641522" className="parfume-heart" onClick={()=>addToFavorite(id)} />}
        </div>
        <div className="parfume-details">
          <div className="parfume-info">
            <h3>{brand}</h3>
            <h3 className="parfume-name">{name}</h3>
            <p className="parfume-price">{price.toLocaleString("uk-UA")}₴</p>
          </div>
          <div className="parfume-cart">
            <ShoppingCart size={20} color="white" onClick={()=>{toCart({parfumeId:id,quantity:1})}} />
          </div>    
        </div>
      </div>
    );
}
export default ParfumeItem;