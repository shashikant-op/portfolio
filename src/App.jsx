import "./index.css"
import BackgroundNoise from './background/noisybg'
import AnimatedCursor from 'react-animated-cursor'
import Card from './ui/card'
import Button from "./ui/button"
import { IoHomeOutline } from "react-icons/io5";
import Input from "./ui/input";
import Textarea from "./ui/textarea"
import Profile from "./ui/profile"
import Fancybutton from "./ui/fancy-btn"
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import Livetime from "./ui/live-clock"
import Magneticwraper from "./ui/mangnetic_wraper"
import Landingpage from "./section/landing"
import Feature from "./section/feature"
import Scrolldown from "./ui/scrolldownbtn"
import { HiArrowDown } from "react-icons/hi";
import Project from "./section/project"
import About from "./section/about"
import Footer from "./section/footer"
import TechStack from "./component/techstack"
import { useEffect } from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';
import Task from "./section/task"
import DBMSRoadmap from "./section/task"
import DBMSRoadmapLauncher from "./section/taks"
function App() {
useEffect(() => {
  AOS.init({
    duration: 800, // Animation duration
    easing: 'ease-out-back', // Elegant easing curve
    once: true, // Animations only run once
  });
}, []);
  return (
    <div className="w-full overflow-x-hidden">
       <AnimatedCursor/>
      <BackgroundNoise/>

      <div>
       < Landingpage/>
       <div className="flex items-center justify-center h-4  md:hidden z-40 pt-[-10] ">
        <Magneticwraper>
        <Scrolldown  placeholder={<HiArrowDown className="size-20 !font-thin" />}/>
        </Magneticwraper>
          
        </div>
         {/* live timezone */}

      <div className=" relative left-35 md:left-170 lg:bottom-4 lg:right-4 z-[50] !text-4xl">
        <Livetime city="Asia/Kolkata" />
      </div>
       <Feature/>
       <div className="mt-3">
<Project/>
       </div>
       <div>
        <About/>
       </div>
       <div>
        <TechStack/>
       </div>
       <div className="select-none">
        <DBMSRoadmapLauncher/>
       </div>
       <div>
        <Footer/>
       </div>
       
      </div>
      
    </div>
     
  )
}

export default App
