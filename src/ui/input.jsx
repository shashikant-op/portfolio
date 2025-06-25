import React from "react";
function Input ({ icon ,placeholder,type} ){
    return (
        <div className="relative w-full">
      {/* icon */}
      <div className=" absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none">
        {icon}
      </div>
      
      <input
       type={type} 
       placeholder={placeholder}  
       className=" w-full background-primary  text-white rounded-lg text-sm ps-10 py-4 focus:outline-none px-2.5 mt-2" />

        </div>
        
    )
}
export default Input;