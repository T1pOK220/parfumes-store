import { BrowserRouter, Routes,Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Catalog from "./pages/Catalog/Catalog";
import MainLayout from "./layouts/MainLayout";
import Favourites from "./pages/Favorites/Favorites";
import Cart from "./pages/Cart/Cart";
import SearchPage from "./pages/Search/Search";
import Profile from "./pages/Profile/Profile";
import Login from "./pages/Login/Login";
import Registration from "./pages/Registration/Registration";
function App() {
  return (
  <BrowserRouter>
            <Routes>
              <Route element={<MainLayout/>}>
              <Route path="/" element={<Home />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/favorites" element={<Favourites />} />
               <Route path="/cart" element={<Cart />} />
               <Route path="/search" element={<SearchPage />} />
               <Route path="/profile" element={<Profile />} />
              </Route>
              <Route path="/login" element={<Login/>}/>
              <Route path="/registration" element={<Registration/>}/>
            </Routes>

        </BrowserRouter>

  );
}

export default App;
