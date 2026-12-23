import "./Icon.css";
function Icon({ iconSrc }: { iconSrc: string }){
    return(
        <div className="social_media_icon">
            <img src={iconSrc} alt="" />
        </div>
    )
}
export default Icon;