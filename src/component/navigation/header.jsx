import React from "react";
import Profile from "../../ui/profile";
import Fancybutton from "../../ui/fancy-btn";
import MagneticWrapper from "../../ui/mangnetic_wraper";
import { FaArrowRight } from "react-icons/fa";

function Header() {
  return (
    <div className="flex  w-full items-center justify-center px-4  py-3 sm:px-6 sm:py-4 sm:pt-3  md:px-8 md:justify-between">
      <Profile />
      <div className=" hidden md:inline !z-40">
                <MagneticWrapper>
                    <Fancybutton text="Resume" icon={<FaArrowRight />} />
                  </MagneticWrapper>
      </div>
    </div>
  );
}
export default Header;
