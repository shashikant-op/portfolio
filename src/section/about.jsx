import React from "react";
import Heading from "../component/heading";

const timeline = [
  {
    year: "2022",
    title: "Started Web Development",
    desc: "Began my journey with HTML, CSS, and JavaScript. Built small responsive websites and learned the basics of frontend development.",
  },
  {
    year: "2023",
    title: "Full-Stack Developer",
    desc: "Mastered the MERN stack and built full-stack projects like Smart Interior AR, AI FileHub, and Tourplan Airbnb clone.",
  },
  {
    year: "2024",
    title: "AI & Realtime Systems",
    desc: "Integrated OpenAI, WebRTC, and Socket.IO in real-time apps like CampusWhisper and TourGenie with AI trip planning.",
  },
  {
    year: "2025",
    title: "Scaling Business Apps",
    desc: "Working on scalable SaaS apps and startup tools combining AR, AI, and eCommerce — building smooth, production-ready platforms.",
  },
];
const upcoming = [
  {
    year: "2026",
    title: "Advanced AI & AR Solutions",
    desc: "Planning to develop advanced AI-driven applications with AR capabilities for enhanced user experiences in various industries.",
  },
  {
    year: "2027",
    title: "building Scalable SaaS",
    desc: "Aiming to create scalable SaaS products that leverage cutting-edge technologies to solve real-world problems for businesses and consumers.",
  }
  
];

const About = () => {
    
  return (
    <div className="select-none">
        <div className="ml-4">
        <Heading number={"03"} title1="About" title2="Me" />
        </div>
    <section className="w-full px-4 py-1 text-gray-200">
       
         <div className=" sm:hidden ">
             <Heading  number={"Journey"}  />

        </div>
         <div className="hidden pb-22 sm:flex">
             <Heading  number={"Devloper Journey"}  />

        </div>
      <div className="max-w-5xl mx-auto">
        
        
       
       <div className="relative border-l border-gray-800 ml-2 sm:ml-8 pl-6 space-y-10">
  {/* The Main Stem - Thin & Subtle */}
  <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-blue-500/50 via-gray-800 to-transparent" />

  {[...timeline, ...upcoming].map((item, index) => {
    const isUpcoming = index >= timeline.length;
    
    return (
      <div key={index} className="relative group">
        {/* The Node - Hollow design for a cleaner look */}
        <div className={`
          absolute -left-[30px] top-1 w-4 h-4 rounded-full border-2 z-10 bg-[#0A0A0A] transition-all
          ${isUpcoming 
            ? "border-amber-500/50 shadow-[0_0_8px_rgba(245,158,11,0.3)]" 
            : "border-blue-500 group-hover:border-blue-400"}
        `} />

        <div className="flex flex-col gap-1.5">
          {/* Header Block - Stacked on Mobile, Row on Desktop */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <time className={`
              text-[9px] uppercase tracking-widest font-bold 
              ${isUpcoming ? "text-amber-500/80" : "text-blue-500/80"}
            `}>
              {item.year}
            </time>
            <h4 className="text-[15px] sm:text-lg font-medium text-gray-100 leading-tight">
              {item.title}
            </h4>
          </div>

          {/* Description Block - Reduced padding for Mobile */}
          <div className="
            relative p-3 sm:p-5 rounded-lg 
            bg-[#141414]/40 border border-gray-800/40 
            group-hover:bg-[#1a1a1a]/60 group-hover:border-gray-700/60 
            transition-all duration-300
          ">
            <p className="text-[13px] sm:text-sm text-gray-400 leading-relaxed font-light">
              {item.desc}
            </p>
          </div>
        </div>
      </div>
    );
  })}
</div>
      </div>
    </section>
    </div>
  );
};

export default About;
