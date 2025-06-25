import React, { useState } from "react";
import Heading from "../component/heading";
import ProjectCard from "../component/projectcard";

function Project() {
  const [showAll, setShowAll] = useState(false);

  const projects = [
    {
      title: "Smart Interior AR Tool",
      description:
        "Visualize and place furniture with AR and live customization tools. Supports multivendor eCommerce with fully customized furniture.",
      techStack: ["Next.js", "AR.js", "Tailwind", "Redux", "MongoDB", "Node"],
      previewLink: "https://www.sharmafurnitureworks.com",
      status: "done",
    },
    {
      title: "Smart FileHub AI Docs",
      description:
        "Manage files securely. Supports public file sharing, admin analytics, and integrates AI document summarization (coming soon).",
      techStack: ["React.js", "Node.js", "MongoDB", "Multer", "JWT", "Tailwind"],
      previewLink: "https://workspace-one-theta.vercel.app/",
      status: "done",
    },
    {
      title: "Tourplan",
      description:
        "A full-featured Airbnb clone to book stays, list properties, and manage travel plans. Built for scalability and modern UX.",
      techStack: ["Next.js", "Tailwind", "MongoDB", "Prisma", "NextAuth", "Cloudinary"],
      previewLink: "https://tourplan-pxg6.onrender.com/",
      status: "done",
    },
    {
      title: "Smart Tour Planning",
      description:
        "An intelligent mobile app that generates optimized itineraries using AI. Features map-based planning and day-wise suggestions.",
      techStack: ["React Native", "Node.js", "MongoDB", "Tailwind", "Mapbox", "OpenAI API"],
      previewLink: "",
      status: "working on",
    },
    {
      title: "CampusWhisper",
      description:
        "A real-time anonymous college chat app with rooms, expiry codes, and WebRTC-based interaction.",
      techStack: ["Next.js", "Node.js", "Socket.IO", "Tailwind", "MongoDB", "WebRTC"],
      previewLink: "",
      status: "pending",
    },
  ];

  const visibleProjects = showAll ? projects : projects.slice(0, 1);

  return (
    <div className="!mt-10">
      <div className="p-4">
        <Heading number={"02"} title1="Project" title2="Work" />

        <div className="p-4 sm:hidden flex flex-col sm:flex-row flex-wrap gap-y-5 gap-x-3">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
         <div className="p-4 hidden sm:flex flex-col sm:flex-row flex-wrap gap-y-5 gap-x-3">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>

        {/* Show More / Show Less Button */}
        <div className="text-center sm:hidden mt-6">
          <button
            onClick={() => setShowAll(!showAll)}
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
