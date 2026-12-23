interface PageTitleProps{
    path:string;
    title:string;
}
import "./PageTitle.css"
function PageTitle ({path,title}:PageTitleProps){
    return(
            <div className="page_title">
            <p>{path}</p>
            <h2>{title}</h2>
        </div>
    )
}
export default PageTitle;