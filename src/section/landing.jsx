import React from "react";
import Header from "../component/navigation/header";
import MagneticWrapper from "../ui/mangnetic_wraper";
import Fancybutton from "../ui/fancy-btn";
import { FaArrowRight } from "react-icons/fa";
import Livetime from "../ui/live-clock";
import { TypeAnimation } from "react-type-animation";
import Scrolldown from "../ui/scrolldownbtn";
import { HiArrowDown } from "react-icons/hi";

import GraphemeSplitter from "grapheme-splitter"; // npm i grapheme-splitter
const splitter = new GraphemeSplitter();

function Landingpage() {
  return (
    <div className="relative h-screen p-0 !z-40 pt-5 sm:p-2 text-white overflow-hidden">
    
      <Header />

     

      {/* magnetic resume button */}

     

      {/* main text div */}

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 sm:px-10 md:px-16 ">
        <div className="max-w-5xl px-4 sm:px-8 py-6 sm:py-20 lg:pt-35">
         
          <div className="text-[16vw] sm:text-[15vw] lg:text-[10vw] 2xl:text-[9rem] font-extrabold leading-[17vw] sm:leading-[13vw] lg:leading-[9vw] 2xl:leading-[9rem] tracking-tight">
        
            <div className="text-transparent hidden lg:inline bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 pb-2 lg:mr-[-10] sm:pb-4">
              Unleashing
            </div>

           
            <div className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 pb-2 lg:mr-[-10] sm:pb-4">
              <TypeAnimation
                splitter={(str) => splitter.splitGraphemes(str)}
                sequence={["Igniting", 2000, "Unveiling", 2000, "Unleashing", 2000]}
                className="text-[16vw] pl-1 lg:hidden"
                repeat={Infinity}
              />
            </div>

            {/* Other Words */}
            <div className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500 pb-2 sm:pb-4">
              Boundless
            </div>
            <div className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-red-500 pb-2 sm:pb-4">
              Creativity
            </div>
          </div>

          {/* ✅ Subtitle */}
          <div className="text-xs sm:text-sm md:text-base lg:text-lg leading-relaxed tracking-wide font-light text-gray-300 max-w-2xl mx-auto mt-3 sm:mt-6 px-2 sm:px-6">
            <span className="block">Redefining the future,</span>
            <span className="block">where passion meets precision</span>
            <span className="block">and innovation knows no limits.</span>
            <span className="block">Transforming challenges into opportunities.</span>
          </div>
        </div>
       
      </div>
     
      <div className="absolute hidden md:inline !mt-100 left-10 md:!mt-60  md:left-30 md:bottom-0  md:mb-15 ">
        <MagneticWrapper>
        <Scrolldown  placeholder={<HiArrowDown className="size-20 !font-thin" />}/>
        </MagneticWrapper>
          
        </div>
         <div className="absolute  bottom-30  left-4 !z-40 sm:bottom-10 sm:left-10 md:hidden  ">
        <MagneticWrapper>
          <Fancybutton text="Resume" icon={<FaArrowRight />} />
        </MagneticWrapper>
      </div>
      
    </div>
  );
}

export default Landingpage;
