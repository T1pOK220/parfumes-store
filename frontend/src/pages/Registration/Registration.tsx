import "./Registrarion.css";
import logo from "../../assets/logo.png";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Mail,LockKeyhole,Eye,EyeOff,User,IdCard} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRegistration } from "../../hooks/useRegistration";
import {handleApiError} from "../../lib/handle-api-error"
import {
  registrationSchema,
  type RegistrationFormData,
} from "../../schemas/registration.schema";
import ApiError from "../../components/ShowError/ApiError"
function Registration (){
    const navigate = useNavigate();
    const {mutate}=useRegistration();
    const {
         register,
         handleSubmit,
         setError,
         formState: { errors, isSubmitting },
         } = useForm<RegistrationFormData>({
         resolver: zodResolver(registrationSchema),
        });
    const [showPassword,setShowPassword]= useState<boolean>(false);
    const onSubmit = (data:RegistrationFormData)=>{
          mutate(data, {
      onError: (err) => {
        handleApiError(err, data, setError);
      },
    });
    }
return(
    <div className="wrapper">
        <div className="login">
            <div style={{display:"flex",justifyContent:"center"}}>
                <div className="greeting_login">
                   <img src={logo} className="logo" alt="" />
                   <h2>Створення акаунта</h2>
                   <p>Приєднуйся до світу PARFUMÉ</p>
                </div>
            </div>
                 <form className="login_form" onSubmit={handleSubmit(onSubmit)}>
                    <div className="email_input_box">
                           <input type="text" placeholder="І'мя" {...register("first_name")}/>
                           <User className="mail" color="#444343" />
                            {errors.first_name && (
                              <p className="error">{errors.first_name.message}</p>
                             )}
                    </div>
                     <div className="email_input_box">
                           <input type="text" className={errors.last_name?"error_input":""} placeholder="Прізвище" {...register("last_name")}/>
                           <IdCard  className="mail" color="#444343"/>
                            {errors.last_name && (
                                 <p className="error">{errors.last_name.message}</p>
                             )}
                    </div>
                        <div className="email_input_box">
                           <input type="email" placeholder="Email"  {...register("email")}/>
                            <Mail className="mail" color="#444343" />
                            <ApiError error={errors.email?.message} />
                    </div>
                    <div className="email_input_box">
                        <input type={showPassword?"text":"password"} 
                         {...register("password")}
                         placeholder="Password"/>
                        <LockKeyhole className="lock" />
                        {showPassword?<EyeOff  className="eye"onClick={()=>{setShowPassword(false)}}/>:<Eye className="eye" onClick={()=>{setShowPassword(true)}}/>}
                             {errors.password && (
                                 <p className="error">{errors.password.message}</p>
                             )}
                    </div>
                    {errors.root&&(<p className="error">{errors.root.message}</p>)}
                    <p className="forgot_password">Забули пароль?</p>
                    <button className="login_btn" type="submit" disabled={isSubmitting}>Зареєструватись</button>
                    <p style={{textAlign:"center"}}>Вже є акаунта? <span style={{color:"#612c2c",fontWeight:"bolder",cursor:"pointer"}} onClick={()=>{navigate("/login")}}>Увійти</span></p>
                </form>
        </div>
    </div>

)
}
export default Registration;
