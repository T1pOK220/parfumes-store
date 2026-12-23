import { parfumes } from "../Catalog/Catalog.types";
import "./Search.css"
import { Search } from "lucide-react";
import zara from "../../assets/zara_vanila1.png"
import "../../components/ParfumeListItem/ParfumeListItem.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type {Parfume} from "../../types/parfumes.types"
import ParfumeItem from "../../components/ParfumeItem/ParfumeItem"
import { useParfumes } from "../../hooks/useParfumes";
function SearchPage (){
    const [search,setSearch]=useState("");
    const navigate = useNavigate();
    const {data:parfumes}=useParfumes();
     const [foundParfumes, setFoundParfumes] = useState<Parfume[]>([]);
     const rules = new Intl.PluralRules("uk");
    const forms: Record<string, string> = { one: "товар", few: "товари", many: "товарів", other: "товару" };
    const word = forms[rules.select(foundParfumes.length)];
    function findParfumes (){
        const query = search.trim().toLowerCase();
         if (!query) {
             setFoundParfumes([]);
              return;
        }
        if(query==""){
            setFoundParfumes([]);
              return;
        } 
      setFoundParfumes(
  parfumes?.filter((p) =>
    `${p.brand} ${p.name}`.toLowerCase().includes(query)
  ) ?? []
);
    }
    return (<div className="search">
        <h2>Пошук</h2>
        <div className="input_container">
        <div className="search_input">
        <Search color="gray" className="scale" size={20}/> 
        <input type="text" value={search} onChange={(e)=>{setSearch(e.target.value)}} placeholder="Пошук..." />
        <button onClick={findParfumes}>Шукати</button>
        </div>
        </div>
       {foundParfumes.length>0 ? <><div className="result">
            <h3>Результати за «<span>{search}</span>»</h3>
            <p>{foundParfumes.length} {word}</p>
        </div>
        <ul className="foundItems">{foundParfumes.map(p=>(    <div className="parfume_list_item">
        <div className="info_container">
            <div className="img_container">
                <img src={zara} alt="" />
            </div>
            <div className="parfume_info">
                <p>{p.brand}</p>
                <h4>{p.name}</h4>
            </div>
        </div>
       <div className="parfume_sum_info"> 
          <button className="to_cart" onClick={()=>{navigate("/cart")}}>До кошика</button>
         <h3>{p.price.toLocaleString("uk-UA")} ₴</h3>
        </div>
    </div>))}</ul></> : <div className="notification"><p>Нічого не знайдено</p></div>}
    <div className="can_be_like">
        <h3 className="header_likes">Вам можуть сподобатись</h3>
        <ul>
            {parfumes?.slice(0, 4).map(p=>(<li><ParfumeItem id={p.id} name={p.name} brand={p.brand} price={p.price} imageUrl={zara} isFavorites={false}/></li>))}
        </ul>
    </div>
    </div>)
}
export default SearchPage;