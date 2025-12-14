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
    <div>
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
        
        
       
        <div className="relative  border-gray-700  sm:ml-8 pl-3 space-y-5 ">
          {timeline.map((item, index) => (
            <div
              key={index}
              className={`relative group transition-all duration-300 ${
                index % 2 === 0 ? "sm:translate-x-[-30px]" : "sm:translate-x-[30px]"
              }`}
            >
              {/* Circle */}
              <div className="absolute -left-[1.05rem] top-1.45 w-4 h-4 bg-blue-500 rounded-full border-2 border-white animate-pulse z-10" />

              {/* Bar */}
              <div className="absolute -left-[0.7rem] top-1.5 w-1 h-full bg-gradient-to-b from-blue-600 to-transparent z-0" />

              {/* Content */}
              <div className="bg-[#1A1A1A]/70 border border-[#2b2b2b] backdrop-blur-md rounded-xl p-5 shadow-md">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-pink-400 font-bold">{item.year}</span>
                  <span className="text-white font-semibold">{item.title}</span>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
          {upcoming.map((item, index) => (
            <div
              key={index}
              className={`relative group transition-all duration-300 ${
                index % 2 === 0 ? "sm:translate-x-[-30px]" : "sm:translate-x-[30px]"
              }`}
            >
              {/* Circle */}
              <div className="absolute -left-[1.05rem] top-1.45 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse z-10" />

              {/* Bar */}
              <div className="absolute -left-[0.7rem] top-1.5 w-1 h-full bg-gradient-to-b from-red-500 to-transparent z-0" />

              {/* Content */}
              <div className="bg-[#1A1A1A]/70 border border-[#2b2b2b] backdrop-blur-md rounded-xl p-5 shadow-md">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-red-500 font-bold">{item.year}</span>
                  <span className="text-red-500 font-semibold">{item.title}</span>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </div>
  );
};

export default About;
