import {reactNode} from "react";
import Header from "./card/featured/header";

export default function Featurecard({logo,title,tag,video,active}){
return(
    <div className="link w-full h-full  !bg-[#0E0E0E]/70 border border-[#2b2b2b]  rounded-3xl shadow-lg cursor-pointer flex flex-col flex-nowrap  gap-2 p-2 ">
        {/* header  */}
        <Header title={title} tag={tag}/>
        <video controls className="w-full h-64 rounded-xl">
    <source src={video} type="video/mp4" />
    Your browser does not support the video tag.
</video>
       
    </div>
)
}