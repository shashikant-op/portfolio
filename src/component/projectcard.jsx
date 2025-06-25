import React, { useState } from "react";
import { Eye } from "lucide-react";

const getStatusStyles = (status) => {
  const map = {
    done: {
      color: "bg-green-500",
      label: "Done",
    },
    "working on": {
      color: "bg-yellow-400",
      label: "Working On",
    },
    pending: {
      color: "bg-red-500",
      label: "Pending",
    },
  };
  return map[status.toLowerCase()] || map.pending;
};

const ProjectCard = ({ title, description, techStack, previewLink, status }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const statusInfo = getStatusStyles(status);

  return (
    <div className="w-full max-w-sm mx-auto [perspective:1000px]">
      <div
        className={`relative w-full h-[370px] transition-transform duration-700 [transform-style:preserve-3d] ${
          isFlipped ? "[transform:rotateY(180deg)]" : ""
        } lg:hover:[transform:rotateY(180deg)]`}
      >
        {/* Front Side */}
        <div className="absolute w-full h-full [backface-visibility:hidden] glass-card border border-[#2b2b2b] rounded-2xl p-6 shadow-md flex flex-col justify-between bg-[#0E0E0E]/70">
          {/* Status */}
          <div className="absolute top-4 right-4 flex items-center space-x-2 bg-[#1A1A1A]/80 px-3 py-1 rounded-full text-sm text-white font-medium">
            <span className={`w-2.5 h-2.5 rounded-full ${statusInfo.color}`}></span>
            <span>{statusInfo.label}</span>
          </div>

          <div className="mt-6">
            <h2 className="text-2xl font-extrabold mb-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">
              {title}
            </h2>
            <p className="text-gray-300 text-sm mb-4 leading-relaxed">{description}</p>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech, i) => (
                <span
                  key={i}
                  className="text-xs px-3 py-1 rounded-full bg-[#1C1C1C]/80 text-gray-300 border border-[#333]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <button
            onClick={() => setIsFlipped(true)}
            className="mt-4 text-sm font-medium text-white border border-white px-4 py-2 rounded-full hover:bg-white hover:text-black transition-all sm:block lg:hidden"
          >
            See Project →
          </button>
        </div>

        {/* Back Side */}
        <div className="absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] glass-card border border-[#2b2b2b] rounded-2xl p-6 flex flex-col justify-center items-center text-center bg-[#1A1A1A]/70">
          <p className="text-white mb-4 text-lg font-semibold">Preview Project</p>
          <a
            href={previewLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-black font-semibold bg-white px-5 py-2 rounded-full shadow hover:scale-105 transition-transform"
          >
            <Eye className="w-4 h-4" />
            Live Preview
          </a>

          <button
            onClick={() => setIsFlipped(false)}
            className="mt-4 text-sm font-medium text-white border border-white px-4 py-2 rounded-full hover:bg-white hover:text-black transition-all sm:block lg:hidden"
          >
            ← Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
