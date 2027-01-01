import React from "react";
import { Link } from "react-router-dom";
import Profile from "../../ui/profile";
import Fancybutton from "../../ui/fancy-btn";
import MagneticWrapper from "../../ui/mangnetic_wraper";
import { FaArrowRight } from "react-icons/fa";
import { FiBookOpen } from "react-icons/fi";

function Header() {
  return (
    <div className="relative z-50 flex w-full flex-col gap-3 items-center justify-center px-4 py-3 sm:px-6 sm:py-4 sm:pt-3 md:flex-row md:px-8 md:justify-between">
      <Profile />
      <div className="flex items-center gap-3 md:gap-4 !z-50">
        <Link
          to="/letters"
          className="group inline-flex items-center gap-2 rounded-full bg-[rgba(255,255,255,0.05)] border border-[#2b2b2b] px-5 py-2.5 text-sm md:text-base font-medium text-white backdrop-blur-md hover:bg-white/[0.1] hover:border-white/30 transition-all duration-200 select-none"
        >
          <FiBookOpen className="w-4 h-4 text-blue-400 group-hover:text-purple-400 transition-colors" />
          <span>Letters</span>
        </Link>
        <div className="hidden md:inline !z-40">
          <MagneticWrapper>
            <Fancybutton text="Resume" icon={<FaArrowRight />} />
          </MagneticWrapper>
        </div>
      </div>
    </div>
  );
}
export default Header;
