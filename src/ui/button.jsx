import React from "react";
import { Link } from "react-router-dom";
import cn from "classnames";
import "../index.css";

function Button({ children, link, isicon, classname }) {
  return (
    <>
      {link ? (
        <Link to={link} target="link" className="w-10 h-10 cursor-pointer">
          <Buttonbody isicon={isicon} classname={classname}>
            {children}
          </Buttonbody>
        </Link>
      ) : (
        <div>
          <Buttonbody isicon={isicon} classname={classname}>
            {children}
          </Buttonbody>
        </div>
      )}
    </>
  );
}

const Buttonbody = ({ children, isicon, classname }) => {
  return (
    <div className="flex-none  w-full h-auto">
            <div
            className={cn(
            "cursor-pointer bg-[rgba(255,255,255,0.05)] text-primary-foreground whitespace-nowrap rounded-full select-none text-sm font-medium hover:bg-white/[0.1] transition-colors duration-100 flex items-center justify-center gap-2",
            classname,
            isicon ? "h-10 w-10" : "w-max h-full px-3 py-2"
        )}
        >
        {children}
        </div>

    </div>
  );
};

export default Button;
