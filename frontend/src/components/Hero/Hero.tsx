import "./Hero.css";
import {ArrowRight} from "lucide-react";
function Hero (){
    return (
       <section className="hero">
            <div className="hero_content">
                <h1>Аромат що розповідає про тебе</h1>
                <p>Відкрий колекцію парфумів,які залишають враження</p>
                <button className="hero_button">
                    Перейти до каталогу
                    <ArrowRight size={20} />
                </button>
            </div>
        </section>
    );
}
export default Hero;