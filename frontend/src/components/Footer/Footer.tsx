import "./Footer.css";
import logo from "../../assets/logo.png";
import Icon from "../SocialMediaIcon/Icon"
import instagram from "../../assets/instagram.png"
import facebook from "../../assets/facebook-logo.png"
import telegram from "../../assets/telegram.png"
import { Link } from "react-router-dom";
function Footer(){
return(
    <footer>
     <div className="footer_content"> 
         <div className="footer_main_info">
            <div className="header_logo"><img src={logo} alt="Parfumes Store" /><h1>PARFUMÉ</h1></div>
            <p>Оригінальна парфумерія для неї, для нього й для тих, хто шукає свій аромат. Доставляємо по всій Україні.</p>
            <div className="social_media_links">
                <Icon iconSrc={instagram}/>
                <Icon iconSrc={facebook}/>
                <Icon iconSrc={telegram}/>
            </div>
         </div>
         <div className="catalog_links">
            <h3>Каталог</h3>
            <Link to="/womans">Жіночі</Link>
            <Link to="/mans">Чоловічі</Link>
            <Link to="/unisex">Унісекс</Link>
            <Link to="/brands">Бренди</Link>
            <Link to="/gift-boxes">Подарункові набори</Link>
         </div>
           <div className="catalog_links">
            <h3>Покупцям</h3>
            <Link to="/womans">Доставка й оплата</Link>
            <Link to="/mans">Поверненя і обмін</Link>
            <Link to="/unisex">Як обрати аромат</Link>
            <Link to="/gift-boxes">Питання й відповіді</Link>
            <Link to="/gift-boxes">Про нас</Link>
         </div>
           <div className="catalog_links">
            <h3>На зв'язку</h3>
            <p style={{fontSize:14}}><b>+380 (000) 000-00-00</b></p>
            <p>parfumeStore@gmail.com</p>
            <div className="subscription_form">     <input type="email" placeholder="Ваш email" className="input_email_notification"/> <p className="btn_subscription">Підписатися</p><br/>
            <label htmlFor="">Раз на місяць пишемо про новинки й добірки ароматів</label></div>
         </div>
      </div>
      <div className="line"></div>
       <div className="footer_bottom">
      <span>© 2026 PARFUMÉ. Усі права захищено.</span>
      <nav aria-label="Правова інформація">
        <a href="#">Політика конфіденційності</a>
        <a href="#">Публічна оферта</a>
      </nav>
      <div className="pay" aria-label="Способи оплати">
         <span>Visa</span>
         <span>Mastercard</span>
         <span>Apple Pay</span>
        </div>
    </div>
    </footer>
)
}
export default Footer;