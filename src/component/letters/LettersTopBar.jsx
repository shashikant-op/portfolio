import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Share2, Check, ArrowLeft, Shield } from "lucide-react";
import { useLetters } from "../../context/LettersContext";
import myimage from "../../assets/images/myimages.png";

export default function LettersTopBar({
  onSearchToggle,
  onSubscribeClick,
  onLogoClick,
  showSearch = true,
  showSubscribe = true,
  backTo = "/",
  backLabel = "Portfolio",
}) {
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();
  const { isAdminLoggedIn, isAdminRevealed } = useLetters();
  const showAdminBtn = isAdminLoggedIn || isAdminRevealed;

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-black/80 backdrop-blur-xl border-b border-[#2b2b2b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Left: Avatar + Back to Portfolio */}
        <div className="flex items-center gap-3 min-w-0">
          <Link
            to={backTo}
            title={`Back to ${backLabel}`}
            className="relative flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-r from-blue-700 to-green-500 p-[2px] shrink-0 hover:scale-105 transition-transform"
          >
            <img
              src={myimage}
              alt="Shashikant Sharma"
              className="w-full h-full rounded-full object-cover border border-black"
            />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 border border-black absolute -right-0.5 -bottom-0.5" />
          </Link>
          <Link
            to={backTo}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{backLabel}</span>
          </Link>
        </div>

        {/* Center: Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            if (onLogoClick) {
              onLogoClick();
            } else {
              navigate("/letters");
            }
          }}
          className="oswald-400 text-lg sm:text-xl tracking-[0.22em] text-white uppercase hover:opacity-85 transition-opacity cursor-pointer whitespace-nowrap"
        >
          SHASHI<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">/</span>LETTERS
        </button>

        {/* Right: Actions matching screenshot layout in portfolio theme */}
        <div className="flex items-center gap-2 sm:gap-3">
          {showSearch && (
            <button
              type="button"
              onClick={onSearchToggle}
              aria-label="Search letters"
              className="w-9 h-9 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={handleShare}
            aria-label="Copy page link"
            title="Copy link"
            className="hidden sm:flex w-9 h-9 rounded-full items-center justify-center text-gray-300 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
          >
            {copied ? (
              <Check className="w-4 h-4 text-green-400" />
            ) : (
              <Share2 className="w-4 h-4" />
            )}
          </button>
          {showSubscribe && (
            <button
              type="button"
              onClick={onSubscribeClick}
              className="px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-white bg-gradient-to-r from-blue-500/80 to-purple-500/80 hover:from-blue-500 hover:to-purple-500 border border-white/10 transition-all cursor-pointer"
            >
              Subscribe
            </button>
          )}
          {showAdminBtn && (
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-gray-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-[#2b2b2b] transition-all"
            >
              <Shield className="w-3.5 h-3.5 text-purple-400" />
              <span className="hidden sm:inline">Admin</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
