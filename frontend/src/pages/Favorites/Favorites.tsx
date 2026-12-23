import PageTitle from "../../components/PageTitle/PageTitle";
import "./Favorites.css";
import ParfumeItem from "../../components/ParfumeItem/ParfumeItem"
import zaraVanillaImage from "../../assets/zara_vanila1.png";
import { useNavigate } from "react-router-dom";
import { useFavourites } from "../../hooks/useFavourites"
import { useAppContext } from "../../context/use-app-context";
import {useClearFavourites} from "../../hooks/useClearFavorite"
function Favorites (){
    const navigate = useNavigate();
    const {mutateAsync:clearFavorites}=useClearFavourites();
    const {isAuthorized}=useAppContext();
    const rules = new Intl.PluralRules("uk");
      const {data,isLoading}=useFavourites();
    const forms: Record<string, string> = { one: "товар", few: "товари", many: "товарів", other: "товару" };
    const word = forms[rules.select(data!=null?data.length:0)];
    const clearFavourites = async ()=>{
        clearFavorites()
    }
    return(
        !isAuthorized?(<div className="logIn_box">
            <p>Щоб керувати обраним потрібно увійти</p>
            <button onClick={()=>{
                navigate("/login");
            }}>Увійти</button>
        </div>): isLoading?(<div className="loading_box"><p className="loading">Завантаження...</p></div>):(data!=null&&data?.length>0?<div className="favorites">
    <PageTitle path="Головна / Обране" title="Обране"/>
    <div className="favorites_nav"><p>{data?.length} {word}</p> <button onClick={clearFavourites}>Очистити список</button></div>
    <div className="favorites_list">
        {data?.map(p=>(<ParfumeItem id={p.id} name={p.name} brand={p.brand} price={p.price} imageUrl={zaraVanillaImage} isFavorites={true}/>))}
    </div>
    <div className="btn-box"><button onClick={()=>{navigate("/catalog")}}>Продовжити покупки</button></div>
    </div>:<div className="loading_box" ><p className="loading">Ви нічого не додали до обраного</p></div>))
}
export default Favorites;