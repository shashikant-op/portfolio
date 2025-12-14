import React, { useState, useRef } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { style } from "framer-motion/client";

// --- Gemini API Configuration ---
const MODEL_NAME = "gemini-2.5-flash-preview-09-2025";
const GEMINI_KEY =import.meta.env.VITE_GEMINI_KEY;
;
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${GEMINI_KEY}`;

// --- Utility Functions ---

// 1. Exponential Backoff Retry mechanism for fetch
const fetchWithRetry = async (url, options, maxRetries = 5) => {
  let lastError = null;
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch(url, options);
      if (response.ok) {
        return response;
      }
      if (response.status >= 400 && response.status < 500) {
        throw new Error(`Client Error: ${response.status}`);
      }
      throw new Error(`Server Error: ${response.status}`);
    } catch (error) {
      lastError = error;
      const delay = Math.pow(2, i) * 1000 + Math.random() * 1000;
      if (i < maxRetries - 1) {
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }
  throw lastError;
};

// 2. Main Gemini API Call Function
const generateAIContent = async (prompt, systemPrompt) => {
  try {
    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
      systemInstruction: { parts: [{ text: systemPrompt }] },
      tools: [{ google_search: {} }],
    };

    const response = await fetchWithRetry(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await response.json();
    const text = result.candidates?.[0]?.content?.parts?.[0]?.text;

    if (text) {
      return text;
    } else {
      console.error("Gemini API returned no text:", result);
      return "Error: Could not generate content. Please try again.";
    }
  } catch (error) {
    console.error("Fetch error:", error);
    return "Error: Failed to connect to AI service.";
  }
};

// --- 1. The Interactive Dot Grid ---
const DotGrid = ({ accentColor }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({ currentTarget, clientX, clientY }) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      className="absolute inset-0 overflow-hidden z-0"
    >
      {[...Array(20)].map((_, i) =>
        [...Array(20)].map((_, j) => (
          <motion.div
            key={`${i}-${j}`}
            className="absolute rounded-full bg-current"
            style={{
              left: `${j * 5}%`,
              top: `${i * 10}%`,
              width: 2,
              height: 2,
              opacity: 0.1,
              color: accentColor,
              background: useMotionTemplate`radial-gradient(150px circle at ${mouseX}px ${mouseY}px, ${accentColor}, transparent 80%)`,
              transform: useMotionTemplate`scale(${useMotionValue(1)})`,
            }}
          />
        ))
      )}
    </motion.div>
  );
};

// --- 2. The Project Card Component (Internal) ---
export function ProjectCardComponent({ project }) {
  const accentRgb =
    project.accentColor.match(/\d+,\s*\d+,\s*\d+/)?.[0] || "255, 255, 255";
  const summaryButtonRef = useRef(null);

  const [aiSummary, setAiSummary] = useState("");
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [showSummaryPopover, setShowSummaryPopover] = useState(false);

  const [aiExpandedDescription, setAiExpandedDescription] = useState(
    project.description
  );
  const [isExpanding, setIsExpanding] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  // Feature 1: Generate concise marketing summary
  const handleGenerateSummary = async () => {
    if (isSummarizing) return;

    if (aiSummary) {
      setShowSummaryPopover((prev) => !prev);
      return;
    }

    setIsSummarizing(true);
    setAiSummary("");
    setShowSummaryPopover(true);

    const systemPrompt = `You are a professional marketing copywriter. Generate a single, concise, and catchy one-sentence summary for a technology project.`;
    const userPrompt = `Project Title: ${project.title}. Core technologies: ${project.tags.join(
      ", "
    )}. Description: ${project.description}`;

    const result = await generateAIContent(userPrompt, systemPrompt);
    setAiSummary(result);
    setIsSummarizing(false);
  };

  // Feature 2: Expand the description into a technical overview (Flip Trigger)
  const handleExpandDescription = async () => {
    if (isExpanding) return;

    if (isExpanded) {
      setIsExpanded(false);
      setTimeout(() => setAiExpandedDescription(project.description), 600);
      return;
    }

    setIsExpanding(true);

    const systemPrompt = `You are a professional web developer and a highly detailed technical document writer. Your task is to expand the provided input into a comprehensive technical overview, formatted STRICTLY as HTML.

**Output Formatting Rules:**
1.  The entire output MUST be enclosed within a single <div> element.
2.  Use <h2> for main section headings and <h3> for sub-headings.
3.  Use <strong> tags for bolding keywords and technical terms.
4.  Use <ul> and <li> tags extensively to break down all points into clear, scannable lists.
5.  Represent comparative data or architecture components using an HTML <table> (<th>, <tr>, <td>).
6.  Do NOT include any Markdown formatting (e.g., #, **, *, -, |, or in the final output. Only use valid HTML tags.`;const userPrompt = `Project Title: ${project.title}. Description: ${project.description}.`;

    const result = await generateAIContent(userPrompt, systemPrompt);
    setAiExpandedDescription(result);
    setIsExpanding(false);
    setIsExpanded(true);
  };

  return (
    
   <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  whileHover={{
    y: -4,
    boxShadow: `0 0 25px -5px ${project.accentColor}, 0 0 0 1px rgba(${accentRgb}, 0.5)`
  }}
  className="group  relative h-full w-full pb-9 md:pb-0 max-w-[900px]  md:max-h-70 overflow-hidden mx-auto rounded-2xl bg-[#0e1012]/80 border border-white/5 transition-all duration-500"
  style={{ boxShadow: `0 4px 20px -10px rgba(0, 0, 0, 0.22)` }}
>
     <div className="flex justify-between items-center">
                 <motion.button
          ref={summaryButtonRef}
          onClick={handleGenerateSummary}
          disabled={isSummarizing}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-3 py-1   md:hidden text-xs font-semibold rounded-2xl bg-blue-700/50 hover:bg-blue-600/70 
                     text-white transition-colors disabled:opacity-50 flex items-center whitespace-nowrap z-40"
                     style={{backgroundColor: project.accentColor}}
        >
          {isSummarizing ? <span className="animate-pulse">... Loading</span> : "✨ AI Summary"}
        </motion.button>
{/* SINGLE POPUP — not duplicated */}
{showSummaryPopover && (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="absolute md:hidden right-4 top-12 w-[250px] p-4 rounded-lg bg-[#0e1012]/90 border backdrop-blur-xl shadow-lg z-50"
    style={{
      borderColor: project.accentColor,
      boxShadow: `0 0 15px rgba(${accentRgb}, 0.5)`
    }}
  >
    <p className="text-sm text-white" style={{ color: project.accentColor }}>
      AI Marketing Pitch:
    </p>

    <p className="text-xs mt-2 text-zinc-300">
      {isSummarizing ? "Generating summary..." : aiSummary}
    </p>

    <button
      onClick={() => setShowSummaryPopover(false)}
      className="absolute -top-2 -right-2 h-6 w-6 bg-red-600 rounded-full text-center text-white"
    >
      ×
    </button>
  </motion.div>
)}
        {/* title heading */}
        <span
  className={`text-[12px] md:hidden font-bold tracking-tight px-3 py-1.5 -ml-1 rounded-lg`}
  style={{
    color: "white",
    background: `linear-gradient(to right, ${project.accentColor}, transparent)`,
    borderLeft: `4px solid white`,
  }}
>
  {project.title}
</span>
            </div>

  {/* Main Wrapper */}
  <div className="relative z-10 flex h-full min-h-[320px]  pb-5 md:pb-0 flex-col md:flex-row">
                      <div className="absolute top-3 right-3 md:top-6 md:right-6 z-40">
        <div className="relative flex items-center justify-center">
          <span
            className="absolute inline-flex h-3 w-3 animate-ping rounded-full opacity-75"
            style={{ backgroundColor: project.accentColor }}
          ></span>
          <span
            className="relative inline-flex h-2 w-2 rounded-full"
            style={{ backgroundColor: project.accentColor }}
          ></span>
        </div>
      </div>

    {/* Left Image */}
    <div className="w-full md:w-[45%] relative overflow-hidden flex-shrink-0 h-[220px]  md:h-auto">
            
      <div className="absolute inset-0 bg-blue-900/10 rounded-2xl mix-blend-overlay z-10" />
           
      <img
        src={project.imageUrl}
        alt={project.title}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = `https://placehold.co/1000x1000/0f172a/94a3b8?text=${project.title}`;
        }}
        className="w-full h-full rounded-2xl object-cover transition-all duration-700 opacity-80 group-hover:opacity-100"
      />

      <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-transparent to-[#0e1012] z-20" />
    </div>

    {/* Right Section */}
    <div className="w-full  md:w-[55%] p-2 md:p-8 flex flex-col "
         style={{ perspective: "1000px" }}>

      {/* Ping Indicator */}
     

      {/* Header */}
      <div className="flex flex-col  hidden md:inline sm:flex-row sm:items-center sm:justify-between w-full mb-4 z-40 gap-3">

          <h3
  className={`text-xl hidden md:inline font-bold tracking-tight px-3 py-1.5 -ml-1 rounded-lg`}
  style={{
    color: "white",
    background: `linear-gradient(to right, ${project.accentColor}, transparent)`,
    borderLeft: `4px solid white`,
  }}
>
  {project.title}
</h3>

        {/* AI Summary Button */}
       <div className="w-full position-absolute flex justify-end top-[-3] items-center">
  <motion.button
    ref={summaryButtonRef}
    onClick={handleGenerateSummary}
    disabled={isSummarizing}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="ml-2 sm:ml-4 px-2 sm:px-3 py-1 !text-[12px] sm:text-xs font-semibold rounded-full 
               hover:bg-blue-600/70 text-white transition-colors disabled:opacity-50 
               flex items-center whitespace-nowrap z-40"
    style={{ backgroundColor: project.accentColor }}   // ⭐ DYNAMIC COLOR HERE
  >
    {isSummarizing ? (
      <span className="animate-pulse">... Loading</span>
    ) : (
      "✨ AI Summary"
    )}
  </motion.button>
</div>


      {/* Popover */}
{showSummaryPopover && (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="absolute left-50 top-28 w-[250px] overflow-inline p-4 rounded-lg bg-[#0e1012]/90 border backdrop-blur-xl shadow-lg z-100"
    style={{
      borderColor: project.accentColor,
      boxShadow: `0 0 15px rgba(${accentRgb}, 0.5)`
    }}
  >
    <p className="text-sm text-white" style={{ color: project.accentColor }}>
      AI Marketing Pitch:
    </p>

    <p className="text-xs mt-2 text-zinc-300">
      {isSummarizing ? "Generating summary..." : aiSummary}
    </p>

    <button
      onClick={() => setShowSummaryPopover(false)}
      className="absolute -top-2 -right-2 h-6 w-6 bg-red-600 rounded-full text-center text-white"
    >
      ×
    </button>
  </motion.div>
)}
      </div>

      {/* Flip Container */}
      <motion.div
        initial={false}
        animate={{ rotateY: isExpanded ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        className="relative flex-grow min-h-[150px] md:min-h-[180px]"
        style={{ transformStyle: "preserve-3d" }}
      >

        {/* Front Face */}
        <div className="absolute inset-0" style={{ backfaceVisibility: "hidden" }}>
          <p className="text-zinc-400 text-sm leading-relaxed pr-2 md:pr-8 whitespace-pre-wrap mb-4">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-3 items-center">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs font-medium text-zinc-300 
                           border border-zinc-700 rounded-full bg-zinc-800/50 hover:border-zinc-500 transition-colors"
              >
                {tag}
              </span>
            ))}
               <motion.button
              onClick={handleExpandDescription}
              disabled={isExpanding}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-1.5 text-xs font-medium rounded-full transition-colors text-white ${
                isExpanded
                  ? "bg-rose-700/50 hover:bg-rose-600/70"
                  : "bg-emerald-700/50 hover:bg-emerald-600/70"
              }`}
            >
              {isExpanding ? <span className="animate-pulse">... Generating</span> : "✨ Tech Deep Dive"}
            </motion.button>
          </div>
          
        </div>
        

        {/* Back Face */}
        <div
          className="absolute !h-full  inset-0 p-3 md:-ml-4 md:-mr-4 rounded-lg  flex flex-col 
                     justify-start overflow-y-auto shadow-inner"
          style={{
            transform: "rotateY(180deg)",
            backfaceVisibility: "hidden",
            borderColor: project.accentColor,
            border: "1px solid color: project.accentColor"
          }}
        >
          <h4 className="text-lg md:text-xl font-bold mb-3"
              style={{ color: project.accentColor }}>
            ✨Technical Deep Dive
          </h4>

       <div className="p-4 rounded-lg  shadow-xl border border-zinc-700">
  {isExpanding ? (
    // State 1: Loading/Generating (Cleaned and colored)
    <p className="text-cyan-400 text-base font-medium flex items-center justify-center space-x-2 py-4">
      <svg className="animate-spin h-5 w-5 text-cyan-400" viewBox="0 0 24 24">
        {/* Simple spinner SVG path */}
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <span>Generating Detailed Technical Analysis...</span>
    </p>
  ) : (
    // State 2: Content Ready (Styled for readability)
    <div
      className="text-zinc-300 text-sm leading-relaxed technical-content-display"
      dangerouslySetInnerHTML={{ __html: aiExpandedDescription }}
    />
  )}
  <motion.button
            onClick={handleExpandDescription}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-4 px-4 mb-10 py-1.5 text-xs font-medium rounded-full bg-rose-700/50 hover:bg-rose-600/70 text-white self-start"
          >
            ✨ Collapse Description
          </motion.button>
</div>

          
        </div>
      </motion.div>
    </div>
  </div>
</motion.div>

  );
}

 

