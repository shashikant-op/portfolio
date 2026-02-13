import React, { useState } from "react";
import Heading from "../component/heading";
import ProjectCard from "../component/projectcard";
import {ProjectCardComponent }from "../component/project_card";

function Project() {
  const [showAll, setShowAll] = useState(false);
  
   const handleClick = () => {
    if (navigator.vibrate) {
      navigator.vibrate(40); 
    }
  };
  

  const projects = [
    {
    id: 1,
    title: "Smart Interior AR Tool",
    description:
      "Visualize and place furniture with AR and live customization tools. Supports multivendor eCommerce with fully customized furniture.",
    tags: ["Next.js", "AR.js", "Tailwind", "Redux", "MongoDB", "Node"],
    status: "done",
    imageUrl:"https://github.com/shashikant-op/workspace/blob/main/opendoor.jpeg?raw=true",
    previewLink: "https://www.sharmafurnitureworks.com",
    accentColor: "rgba(16, 185, 129, 1)",
    hasTitleHighlight: true,
  },
   {
    id: 1,
    title: "Smart FileHub AI Docs",
    description:
     "Manage files securely. Supports public file sharing, admin analytics, and integrates AI document summarization (coming soon).",
      tags: ["React.js", "Node.js", "MongoDB", "Multer", "JWT", "Tailwind"],
    status: "done",
    imageUrl:"https://github.com/shashikant-op/workspace/blob/main/workshop.jpeg?raw=true",
    previewLink: "https://workspace-one-theta.vercel.app/",
    accentColor: "rgba(16, 185, 129, 1)",
    hasTitleHighlight: true,
  },
   {
    id: 1,
    title: "Tourplan",
    description:
     "A full-featured Airbnb clone to book stays, list properties, and manage travel plans. Built for scalability and modern UX.",
    tags: ["Next.js", "Tailwind", "MongoDB", "Prisma", "NextAuth", "Cloudinary"],
    status: "done",
    imageUrl:"https://github.com/shashikant-op/workspace/blob/main/tourplan.jpeg?raw=true",
    previewLink: "https://tourplan-pxg6.onrender.com/",
    accentColor: "rgba(16, 185, 129, 1)",
    hasTitleHighlight: true,
  },
  {
    id: 1,
    title:"Smart Tour Planning",
    description:
     "An intelligent mobile app that generates optimized itineraries using AI. Features map-based planning and day-wise suggestions.",
    tags: ["React Native", "Node.js", "MongoDB", "Tailwind", "Mapbox", "OpenAI API"],
    status: "working on",
    imageUrl:"https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1000&auto=format&fit=crop",
    previewLink: "https://tourplan-pxg6.onrender.com/",
    accentColor: "rgba(10, 49, 191, 1)",
    hasTitleHighlight: true,
  },
  {
    id: 1,
    title:"CampusWhisper",
    description:
      "A real-time anonymous college chat app with rooms, expiry codes, and WebRTC-based interaction.",
      tags: ["Next.js", "Node.js", "Socket.IO", "Tailwind", "MongoDB", "WebRTC"],
    status: "pending",
    imageUrl:"https://github.com/shashikant-op/workspace/blob/main/campuswishper.jpeg?raw=true",
    previewLink: "https://tourplan-pxg6.onrender.com/",
    accentColor: "rgba(244, 67, 54, 1)",
    hasTitleHighlight: true,
  },
  ];

  const visibleProjects = showAll ? projects : projects.slice(0, 1);

  return (
    <div className="!mt-10">
      <div className="p-4">
        <Heading number={"02"} title1="Project" title2="Work" />

        <div className="p-4  sm:hidden flex flex-col sm:flex-row flex-wrap gap-y-5 gap-x-3">
          {visibleProjects.map((project, index) => (
            <ProjectCardComponent key={index} project={project} />
          ))}
        </div>
         <div className="p-4 hidden sm:flex gap-4 overflow-x-auto flex-nowrap scrollbar-hide">
  {projects.map((project, index) => (
    <div key={index} className="flex-shrink-0 w-[900px]">
      <ProjectCardComponent project={project} />
    </div>
  ))}
</div>

        {/* Show More / Show Less Button */}
        <div className="text-center sm:hidden mt-6">
          <button
            onClick={() => {
              setShowAll(!showAll);
              handleClick();
            }}
            className="text-white px-6 py-2 border border-white rounded-full hover:bg-white hover:text-black transition-all"
          >
            {showAll ? "Show Less ▲" : "Show More ▼"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Project;
