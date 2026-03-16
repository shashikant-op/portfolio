import { useState } from "react";
import DBMSRoadmap from "./task";

export default function DBMSRoadmapLauncher() {
  const [showRoadmap, setShowRoadmap] = useState(false);

  const containerStyle = {
    height: "10vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Sora', sans-serif",
  };

  const buttonStyle = {
    padding: "16px 32px",
    width: "fit-content",
    borderRadius: "16px",
    background:
      "linear-gradient(135deg, rgba(99, 101, 241, 0.2), rgba(169, 85, 247, 0.25))",
    border: "1px solid rgba(99,102,241,0.4)",
    color: "#c4b5fd",
    fontSize: "22px",
    fontWeight: "700",
    letterSpacing: "1px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  };

  return (
    <div>
      <div
        style={containerStyle}
        
      >
        <button
            onClick={() => setShowRoadmap((prev) => !prev)}
            className="text-white px-6 py-2 border border-white rounded-full hover:bg-white hover:text-black transition-all"
          >
            {showRoadmap ? "Close ▲" : "DBMS  ▼"}
          </button>
      </div>

      {showRoadmap && <DBMSRoadmap />}
    </div>
  );
}