import React from "react";
import { FaReact, FaNodeJs, FaGitAlt, FaDatabase } from "react-icons/fa";
import { SiMongodb, SiTailwindcss, SiNextdotjs, SiSocketdotio, SiOpenai, SiRedux, SiVite, SiPostman,SiExpo } from "react-icons/si";
import Heading from "./heading";

const stack = {
  Frontend: [
    { name: "React.js", icon: <FaReact className="text-sky-400" /> },
    { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" /> },
    { name: "Redux", icon: <SiRedux className="text-purple-400" /> },
    { name: "Vite", icon: <SiVite className="text-purple-300" /> },
  ],
  Backend: [
    { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-green-400" /> },
    { name: "Socket.IO", icon: <SiSocketdotio className="text-gray-200" /> },
    { name: "Database Design", icon: <FaDatabase className="text-orange-300" /> },
  ],
   Mobile: [
    { name: "React Native", icon: <FaReact className="text-sky-400" /> },
    { name: "Expo", icon: <SiExpo className="text-white" /> },
  ],
  Tools: [
    { name: "Git", icon: <FaGitAlt className="text-orange-500" /> },
    { name: "Postman", icon: <SiPostman className="text-orange-400" /> },
    { name: "Cloudinary", icon: "☁️" },
    { name: "Vercel", icon: "▲" },
    {name:"Render", icon:""}
  ],
  AI_APIs: [
    { name: "OpenAI API", icon: <SiOpenai className="text-white" /> },
    { name: "AR.js", icon: "🧠" },
  ],
};

const TechStack = () => {
  return (
    <section className="w-full select-none px-4 py-16 text-gray-200">
        
      <div className="max-w-5xl mx-auto text-center">
       <Heading number={"Tech Stack"}  />
        <p className="text-sm text-gray-400 mb-10 max-w-2xl mx-auto">
          Here's a look at the technologies, tools, and frameworks I work with regularly to build fast, scalable, and intelligent web applications.
        </p>

       <div className="flex flex-col gap-12 max-w-4xl mx-auto">
  {Object.entries(stack).map(([category, items]) => (
    <div key={category} className="group flex flex-col gap-5">
      {/* Category Header: Ultra-minimalist with a subtle accent line */}
      <div className="flex items-center gap-4 px-1">
        <h3 className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-bold whitespace-nowrap">
          {category.replace("_", " ")}
        </h3>
        <div className="h-[1px] w-full bg-gradient-to-r from-gray-800 to-transparent opacity-50" />
      </div>

      {/* Tech Pills: Flex-wrap for mobile (no more hidden scrolling) */}
      <div className="flex flex-wrap gap-2 sm:grid sm:grid-cols-3 lg:grid-cols-4 sm:gap-4 transition-all">
        {items.map((tech, i) => (
          <div
            key={i}
            className="
              flex items-center gap-3 px-3 py-2 
              rounded-lg border border-gray-800/50 
              bg-[#111]/40 backdrop-blur-sm
              hover:border-gray-600 hover:bg-[#1a1a1a] 
              transition-all duration-300 group/item
              sm:bg-transparent sm:border-gray-900/50 sm:px-2
            "
          >
            {/* Icon: Dimmed by default, pops on hover */}
            <span className="text-base  opacity-60 group-hover/item:grayscale-0 group-hover/item:opacity-100 transition-all duration-500">
              {tech.icon}
            </span>
            
            {/* Text: Professional Slate color */}
            <span className="text-[13px] font-medium  group-hover/item:text-gray-200 transition-colors">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  ))}
</div>
      </div>
    </section>
  );
};

export default TechStack;
