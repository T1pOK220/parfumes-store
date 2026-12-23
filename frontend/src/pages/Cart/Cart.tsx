import "./Cart.css"
import PageTitle from "../../components/PageTitle/PageTitle";
import ParfumeListItem from "../../components/ParfumeListItem/ParfumeListItem";
import { useCart } from "../../hooks/useCart";
import { useAppContext } from "../../context/use-app-context";
import { useNavigate } from "react-router-dom";
import{useCreateOrder} from "../../hooks/useCreateOrder";
function Cart (){
    const {mutateAsync:createOrder}=useCreateOrder();
    const navigate = useNavigate();
    const {data:cart}=useCart();
    const {isAuthorized}=useAppContext();
const sum: number|undefined = cart?.reduce(
    (acc, cur) => acc + (cur.price * cur.quantity),
    0
);
const checkout = async()=>{
    createOrder();
}
return (
  <>
    {isAuthorized ? (
      cart && cart.length > 0 ? (
        <div style={{padding:60}}>
          <PageTitle
            path="Головна / Кошик"
            title="Кошик"
          />

          <div className="cart_content">
            <div className="cart_list">
              {cart.map(p => (
                <ParfumeListItem
                cart_item_id={p.cart_item_id}
                  key={p.id}
                  id={p.id}
                  image_url={p.image_url}
                  brand={p.brand}
                  name={p.name}
                  price={p.price}
                  quantity={p.quantity}
                />
              ))}
            </div>

            <div className="cart_info">
              <h3>Ваш кошик</h3>

              <div style={{
                display: "flex",
                justifyContent: "space-between"
              }}>
                <p>Кількість товару</p>
                <p>{cart.length}</p>
              </div>

              <div className="line"></div>

              <div className="sum">
                <p>Разом</p>
                <p>{sum?.toLocaleString("uk-UA")} ₴</p>
              </div>

              <button className="checkout-btn" onClick={checkout}>
                Оформити замовлення
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="loading_box"> <p className="loading">Кошик порожній</p></div>
      )
    ) : (
      <div className="logIn_box"><p className="loading">Авторизуйтесь, щоб переглянути кошик</p>
      <button onClick={()=>{navigate("/login")}}>Увійти</button>
      </div>
    )}
  </>
)
}
export default Cart;