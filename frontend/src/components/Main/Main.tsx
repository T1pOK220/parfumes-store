import "./Main.css";
import ParfumeItem from "../ParfumeItem/ParfumeItem";
// import zaraVanillaImage from "../../assets/zara_vanila1.png";
// import parfumeImage from "../../assets/parfume.png";
import { ArrowRight } from "lucide-react";
import {useParfumes} from "../../hooks/useParfumes"
function Main() {
    const {data}=useParfumes();
    return (
        <main className="main">
            <div className="main_title">
                <h2>Популярні аромати</h2>
               <div className="main_filters">
                <p>Усі</p>
                <p>Жіночі</p>
                <p>Чоловічі</p>
                <p>Унісекс</p></div>
            </div>
            <div className="main_products">

         {data && data.length > 0 && (
           <div className="main_products">
               {data.slice(0, 4).map((p) => (
                  <ParfumeItem
                      id={p.id}
                         brand={p.brand}
                         name={p.name}
                         price={p.price}
                         imageUrl={p.image_url}
                         isFavorites={false} />
                 ))}
              </div>
            )}
            </div>
            <div className="main_banner">
                <h3>Знайди свій особливий аромат</h3>
               <button className="main_banner_button">
                    Дізнатись більше
                    <ArrowRight size={20} />
                </button>
            </div>
        </main>
    );
}
export default Main;