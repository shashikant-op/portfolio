import "./utlis.css";
import cn from "classnames";
function Fancybutton({text,icon}){
return(
    <a className="fancy-btn">
  <div className="group bg-black hover:bg-transparent hover:opacity-80 transition-all ease-in-out duration-100 hover:text-black rounded-[108em] py-5 px-10 flex items-center gap-2 font-bold text-3xl !text-white cursor-pointer">
    <span>{text}</span>
    <span className="group-hover:translate-x-[.75vw] transition-transform ease-in-out duration-100">
      {icon}
    </span>
  </div>
</a>

)
}
export default Fancybutton;