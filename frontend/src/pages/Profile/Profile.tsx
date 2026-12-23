import { useState } from "react";
import PageTitle from "../../components/PageTitle/PageTitle";
import "./Profile.css";
import type {Orders} from "../../types/orders.types";
import {useNavigate } from "react-router-dom";
import {Eye,EyeOff} from "lucide-react";
import { useAppContext } from "../../context/use-app-context";
import { useOrders } from "../../hooks/useOrders";
import {useUser} from "../../hooks/useUser";
import { useForm } from "react-hook-form";
import { updateUserSchema, type UpdateUserSchema,type UpdateUserInput } from "../../schemas/updateUser.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import {useUpdateUser} from "../../hooks/useUpdateUser"
type profileNavigation = "user_data"|"orders" | "favorites"
function Profile (){
    const navigate = useNavigate();
    const {logOut,isAuthorized}=useAppContext();
    const [nav,setNav]=useState<profileNavigation>("user_data");
    const {data:orders}=useOrders();
    const {data:user}=useUser();
     const [showPassword,setShowPassword]= useState<boolean>(false);
    const {mutateAsync:changeUser}=useUpdateUser()
const { register, handleSubmit, reset } = useForm<
  UpdateUserInput,
  unknown,
  UpdateUserSchema
>({
  resolver: zodResolver(updateUserSchema),
  defaultValues: { first_name: "", last_name: "", email: "", password: "" },
});
    console.log(orders)
    const statusStyles: Record<Orders["status"], string> = {
  "Створено": "created",
  "Відправлено": "sent",
  "В дорозі": "on_road",
  "Доставлено": "delivered",
};
const changeInfo = async(data:UpdateUserSchema)=>{
changeUser(data);
reset()
}
    return (
       <>{
        isAuthorized? <div className="profile">
            <PageTitle path="Головна / Профіль" title="Мій профіль"/>
            <div style={{display:"flex"}}>
                <div className="profile_card">
                    <div>
                        <div className="avatar"><p>{user?.first_name.slice(0,1)}{user?.last_name.slice(0,1)}</p></div>
                         <p style={{fontWeight:600}}>{user?.first_name} {user?.last_name}</p>
                         <p style={{color:"gray",marginBottom:10}}>
                            {user?.email}
                         </p>
                    </div>
                    <ul>
                        <li className={nav=="user_data"?"profile_nav_active":"profile_nav"} onClick={()=>{setNav("user_data")}}>Особисті дані</li>
                        <li className={nav=="orders"?"profile_nav_active":"profile_nav"} onClick={()=>{setNav("orders")}}>Мої замовлення</li>
                        <li className={nav=="favorites"?"profile_nav_active":"profile_nav"} onClick={()=>{setNav("favorites");navigate("/favorites")}}>Обране</li>
                        <li className="profile_nav" onClick={()=>{logOut();navigate("/")}}>Вийти</li>
                    </ul>
                </div>
                {nav=="user_data"&&
                <div className="user_data_container">
                    <h3>Особисті дані</h3>
                    <form action="" noValidate onSubmit={handleSubmit(changeInfo)}>
                        <div className="input_box">
                            <label htmlFor="">Ім'я</label>
                        <input type="text" placeholder={user?.first_name} {...register("first_name")} />
                        </div>
                          <div className="input_box">
                            <label htmlFor="">Прізвище</label>
                        <input type="text"  placeholder={user?.last_name} {...register("last_name")} />
                        </div>
                          <div className="input_box">
                            <label htmlFor="">Емейл</label>
                        <input type="email"  placeholder={user?.email} {...register("email")} />
                        </div>
                          <div className="email_input_box" style={{marginTop:0}}>
                            <label htmlFor="" style={{color:"#797979"}}>Пароль</label>
                        <input type={showPassword?"text":"password"} style={{padding:8}} placeholder="*************"  {...register("password")}/>
                        {showPassword?<EyeOff  className="eye" style={{top:28}} onClick={()=>{setShowPassword(false)}}/>:<Eye className="eye" style={{top:28}} onClick={()=>{setShowPassword(true)}}/>}
                    </div>
                         <button className="change_info_btn" type="submit">Зберегти зміни</button>
                    </form>
                </div>}
                 {nav=="orders"&&
                <div className="user_data_container">
                    <h3>Мої замовлення</h3>
                    <div className="sheet_box">
                        <table className="orders_sheet">
                       <thead >
                          <tr >
                              <th style={{textAlign:"start"}}>№</th>
                              <th style={{textAlign:"start"}}>Дата</th>
                              <th style={{textAlign:"start"}}>Статус</th>
                              <th style={{textAlign:"end"}}>Сума</th>
                          </tr>
                      </thead>
                      <tbody>
                        {orders?.map(o=>(<tr>
                            <td>{o.id}</td>
                            <td>{o.date}</td>
                            <td><p className={statusStyles[o.status]}>{o.status}</p></td>
                            <td style={{textAlign:"end"}}>{o.sum}₴</td>
                        </tr>))}
                      </tbody>
                 </table>
                    </div>
                </div>}
            </div>
        </div>:<div className="logIn_box">
            <p>Щоб керувати профілем потрібно увійти</p>
            <button onClick={()=>{
                navigate("/login");
            }}>Увійти</button>
        </div>
       }
       </>
    );
}
export default Profile;