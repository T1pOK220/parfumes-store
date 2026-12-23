import logo from "../../assets/logo.png";
import "./Header.css";
import {Search,User,ShoppingBag} from "lucide-react";
import {NavLink, useNavigate} from "react-router-dom";
function Header() {
  const navigate = useNavigate();
  return (
    <header className="header">
      <div className="header_logo"><img src={logo} alt="Parfumes Store" /><h1>PARFUMÉ</h1></div>
      <nav className="header_nav">
        <NavLink to="/" end>Головна</NavLink>
        <NavLink to="/catalog">Каталог</NavLink>
        <NavLink to="/favorites">Обране</NavLink>
      </nav>
      <div className="additional_nav">
        <Search size={30} onClick={()=>{
         navigate("/search")
        }} />
        <User size={30} onClick={()=>{
         navigate("/profile")
        }}/>
        <ShoppingBag size={30} onClick={()=>{
         navigate("/cart")
        }} />
      </div>
    </header>
  );
}

export default Header;