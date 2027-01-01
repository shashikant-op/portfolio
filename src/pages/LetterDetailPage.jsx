import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Heart,
  MessageSquare,
  Share2,
  Check,
  Send,
  PenSquare,
} from "lucide-react";
import { useLetters } from "../context/LettersContext";
import { formatDisplayDate } from "../data/letters";
import LettersTopBar from "../component/letters/LettersTopBar";
import MarkdownRenderer from "../component/letters/MarkdownRenderer";
import Footer from "../section/footer";
import myimage from "../assets/images/myimages.png";

export default function LetterDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const {
    letters,
    likedIds,
    isAdminLoggedIn,
    toggleLike,
    addComment,
    incrementView,
  } = useLetters();

  const [copied, setCopied] = useState(false);
  const [commentAuthor, setCommentAuthor] = useState("");
  const [commentText, setCommentText] = useState("");

  const letter = letters.find((item) => item.slug === slug);

  useEffect(() => {
    if (letter?.id) {
      incrementView(letter.id);
    }
    // Only run once when opening a specific slug
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  if (!letter) {
    return (
      <div className="min-h-screen flex flex-col text-white">
        <LettersTopBar
          showSearch={false}
          showSubscribe={false}
          backTo="/letters"
          backLabel="Letters"
        />
        <main className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
          <p className="dotfont text-7xl text-white/15 mb-4">404</p>
          <h1 className="oswald-400 text-3xl mb-3">Letter not found</h1>
          <p className="text-sm text-gray-400 mb-6 max-w-md">
            This article may have been moved, renamed, or deleted from the dashboard.
          </p>
          <Link
            to="/letters"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-black text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Letters
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const isLiked = likedIds.includes(letter.id);
  const relatedLetters = letters
    .filter((item) => item.id !== letter.id && item.status !== "draft")
    .slice(0, 3);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignored
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    try {
      await addComment(letter.id, commentAuthor, commentText);
      setCommentText("");
    } catch {
      // Keep input text if request fails
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-white text-left">
      <LettersTopBar
        showSearch={false}
        showSubscribe={false}
        backTo="/letters"
        backLabel="All Letters"
      />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <button
          type="button"
          onClick={() => navigate("/letters")}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-gray-400 hover:text-white transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Letters
        </button>

        {/* Article Header */}
        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-full text-[11px] uppercase tracking-widest font-medium bg-blue-500/15 border border-blue-500/30 text-blue-300">
              {letter.category}
            </span>
            {letter.status === "draft" && (
              <span className="px-3 py-1 rounded-full text-[11px] uppercase tracking-widest font-medium bg-amber-500/15 border border-amber-500/30 text-amber-300">
                Draft Preview
              </span>
            )}
          </div>

          <h1 className="oswald-400 text-3xl sm:text-5xl text-white leading-[1.1] tracking-wide mb-4">
            {letter.title}
          </h1>

          {(letter.subtitle || letter.excerpt) && (
            <p className="text-base sm:text-lg text-gray-400 font-light leading-relaxed mb-6">
              {letter.subtitle || letter.excerpt}
            </p>
          )}

          {/* Author & Actions Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-[#2b2b2b]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-700 to-green-500 p-[2px]">
                <img
                  src={myimage}
                  alt={letter.author}
                  className="w-full h-full rounded-full object-cover border border-black"
                />
              </div>
              <div>
                <p className="text-sm font-medium text-white">{letter.author}</p>
                <div className="flex items-center gap-3 text-xs text-gray-500 mt-0.5">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {formatDisplayDate(letter.date)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {letter.readTime}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleLike(letter.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                  isLiked
                    ? "bg-pink-500/20 border-pink-500/40 text-pink-300"
                    : "bg-white/[0.05] border-[#2b2b2b] text-gray-300 hover:bg-white/[0.1]"
                }`}
              >
                <Heart
                  className="w-3.5 h-3.5"
                  fill={isLiked ? "currentColor" : "none"}
                />
                {letter.likes || 0}
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium bg-white/[0.05] border border-[#2b2b2b] text-gray-300 hover:bg-white/[0.1] transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    Share
                  </>
                )}
              </button>
              {isAdminLoggedIn && (
                <Link
                  to={`/admin?edit=${letter.id}`}
                  title="Edit in Admin Dashboard"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium bg-white/[0.05] border border-[#2b2b2b] text-gray-300 hover:text-white hover:bg-white/[0.1] transition-all"
                >
                  <PenSquare className="w-3.5 h-3.5 text-purple-400" />
                  Edit
                </Link>
              )}
            </div>
          </div>
        </header>

        {/* Cover Image */}
        {letter.coverImage && (
          <div className="mb-10 rounded-3xl overflow-hidden border border-[#2b2b2b] bg-[#0E0E0E]">
            <img
              src={letter.coverImage}
              alt={letter.title}
              className="w-full max-h-[440px] object-cover"
            />
          </div>
        )}

        {/* Article Body */}
        <article className="pb-12 border-b border-[#2b2b2b]">
          <MarkdownRenderer content={letter.content} />
        </article>

        {/* Discussions Section */}
        <section id="discussions" className="py-10 border-b border-[#2b2b2b]">
          <h2 className="oswald-400 text-2xl tracking-wide text-white flex items-center gap-2.5 mb-6">
            <MessageSquare className="w-5 h-5 text-blue-400" />
            Discussion ({letter.comments?.length || 0})
          </h2>

          <form
            onSubmit={handleCommentSubmit}
            className="rounded-2xl border border-[#2b2b2b] bg-[rgba(14,14,14,0.7)] p-5 mb-8 space-y-3"
          >
            <input
              type="text"
              value={commentAuthor}
              onChange={(e) => setCommentAuthor(e.target.value)}
              placeholder="Your name (optional)"
              className="w-full rounded-xl bg-[rgba(255,255,255,0.05)] border border-[#2b2b2b] focus:border-blue-500/60 focus:outline-none px-4 py-2.5 text-sm text-white placeholder:text-gray-500"
            />
            <textarea
              rows={3}
              required
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Share a thought, takeaway, or question..."
              className="w-full rounded-xl bg-[rgba(255,255,255,0.05)] border border-[#2b2b2b] focus:border-blue-500/60 focus:outline-none px-4 py-3 text-sm text-white placeholder:text-gray-500 resize-none"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 transition-opacity cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Post Reply
              </button>
            </div>
          </form>

          {letter.comments?.length ? (
            <div className="space-y-4">
              {letter.comments.map((comment) => (
                <div
                  key={comment.id}
                  className="rounded-2xl border border-[#2b2b2b] bg-[rgba(20,20,20,0.4)] p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-sm font-medium text-white">
                      {comment.author}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-gray-500">
                      {formatDisplayDate(comment.date)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-300 font-light leading-relaxed">
                    {comment.text}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">
              No comments yet. Start the discussion above.
            </p>
          )}
        </section>

        {/* Related Letters */}
        {relatedLetters.length > 0 && (
          <section className="pt-10">
            <h2 className="oswald-400 text-2xl tracking-wide text-white mb-6">
              Read Next
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedLetters.map((item) => (
                <Link
                  key={item.id}
                  to={`/letters/${item.slug}`}
                  className="group rounded-2xl border border-[#2b2b2b] bg-[rgba(14,14,14,0.7)] overflow-hidden hover:border-gray-600 transition-all flex flex-col"
                >
                  <div className="h-32 overflow-hidden bg-[#141414]">
                    {item.coverImage && (
                      <img
                        src={item.coverImage}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest text-blue-400 mb-1.5">
                      {item.category}
                    </span>
                    <h3 className="text-sm font-semibold text-gray-100 leading-snug line-clamp-2 group-hover:text-white">
                      {item.title}
                    </h3>
                    <span className="mt-auto pt-3 text-[11px] uppercase tracking-wider text-gray-500">
                      {formatDisplayDate(item.date)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
