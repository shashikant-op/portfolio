import React from "react";
import { Link } from "react-router-dom";
import { FiBookOpen, FiArrowUpRight } from "react-icons/fi";

export default function FloatingLettersBtn() {
  const handleClick = () => {
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
  };

  return (
    <Link
      to="/letters"
      onClick={handleClick}
      aria-label="Open Letters"
      className="group fixed bottom-6 right-6 z-[60] p-[1.5px] rounded-full bg-gradient-to-br from-[#00d372] via-[#56acff] to-[#d87cac] shadow-[0_10px_35px_rgba(86,172,255,0.28)] hover:shadow-[0_14px_45px_rgba(216,124,172,0.42)] hover:-translate-y-0.5 active:scale-95 transition-all duration-200 select-none"
    >
      <div className="flex items-center gap-2.5 rounded-full bg-[#0a0a0d]/92 backdrop-blur-xl px-5 py-3 text-white">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
        </span>
        <FiBookOpen className="w-4 h-4 text-blue-400 group-hover:text-purple-400 transition-colors shrink-0" />
        <span className="text-sm font-semibold tracking-wide">Letters</span>
        <FiArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
      </div>
    </Link>
  );
}
