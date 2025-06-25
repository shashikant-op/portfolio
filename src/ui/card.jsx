import React from "react";
import cn from "classnames";
import "../index.css" ;




const Card = ({ title, children, className }) => {
  return (
    <div
      className={cn(
        " background-primary text-primary-foreground relative w-full h-fit rounded-2xl border border-border p-6  overflow-hidden",
        className
      )}
    >
      <div className="flex flex-col gap-y-6">
        {title && (
          <div className="font-pixel">
            <p className="uppercase text-lg">{title}</p>
          </div>
        )}
        {children}
      </div>
    </div>
  );
};

export default Card;
