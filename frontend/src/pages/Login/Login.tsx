import "./Login.css";
import logo from "../../assets/logo.png";
import { Mail,LockKeyhole,Eye,EyeOff} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginSchema, type LoginFormData } from "../../schemas/login.schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ApiError from "../../components/ShowError/ApiError"
import {useLogin} from "../../hooks/useLogin"
import { handleApiError } from "../../lib/handle-api-error";
function Login (){
    const navigate = useNavigate();
    const [showPassword,setShowPassword]= useState<Boolean>(false);
    const {
            register,
            handleSubmit,
            setError,
            formState: { errors, isSubmitting },
            } = useForm<LoginFormData>({
            resolver: zodResolver(loginSchema),
           });
           const {mutate} = useLogin();
    const onSumbit = (data:LoginFormData)=>{
        mutate(data,{
            onError:(err)=>{
                handleApiError(err,data,setError);
            }
        })
    }
return(
    <div className="wrapper">
        <div className="login">
            <div style={{display:"flex",justifyContent:"center"}}>
                <div className="greeting_login">
                   <img src={logo} className="logo" alt="" />
                   <h2>Вхід</h2>
                   <p>Раді бачити вас знову в PARFUMÉ</p>
                </div>
            </div>
                 <form className="login_form" onSubmit={handleSubmit(onSumbit)}>
                    <div className="email_input_box">
                           <input type="email" placeholder="Email" {...register("email")}/>
                            <Mail className="mail" color="#444343" />
                            <ApiError error={errors.email?.message}/>
                    </div>
                    <div className="email_input_box">
                        <input type={showPassword?"text":"password"} placeholder="Password"  {...register("password")}/>
                        <LockKeyhole className="lock" />
                        {showPassword?<EyeOff  className="eye"onClick={()=>{setShowPassword(false)}}/>:<Eye className="eye" onClick={()=>{setShowPassword(true)}}/>}
                        <ApiError error={errors.password?.message}/>
                    </div>
                    <ApiError error={errors.form?.message}/>
                    <p className="forgot_password">Забули пароль?</p>
                    <button className="login_btn" disabled={isSubmitting}type="submit">Увійти</button>
                    <p style={{textAlign:"center"}}>Немає акаунта? <span style={{color:"#612c2c",fontWeight:"bolder",cursor:"pointer"}} onClick={()=>{navigate("/registration")}}>Зареєструватись</span></p>
                </form>
        </div>
    </div>

)
}
export default Login;
