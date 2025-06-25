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
    <section className="w-full px-4 py-16 text-gray-200">
        
      <div className="max-w-5xl mx-auto text-center">
       <Heading number={"Tech Stack"}  />
        <p className="text-sm text-gray-400 mb-10 max-w-2xl mx-auto">
          Here's a look at the technologies, tools, and frameworks I work with regularly to build fast, scalable, and intelligent web applications.
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-left">
          {Object.entries(stack).map(([category, items]) => (
            <div key={category} className="bg-[#1A1A1A]/60 p-5 rounded-xl border border-[#2b2b2b] backdrop-blur-md shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-white">{category}</h3>
              <ul className="space-y-3">
                {items.map((tech, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                    <span className="text-lg">{tech.icon}</span>
                    {tech.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
