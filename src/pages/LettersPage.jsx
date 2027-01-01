import React, { useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Heart,
  MessageSquare,
  Search,
  X,
  Clock,
  Sparkles,
  CheckCircle2,
  PenSquare,
} from "lucide-react";
import { useLetters } from "../context/LettersContext";
import { formatDisplayDate } from "../data/letters";
import LettersTopBar from "../component/letters/LettersTopBar";
import Footer from "../section/footer";
import myimage from "../assets/images/myimages.png";

export default function LettersPage() {
  const {
    letters,
    categories,
    subscribers,
    addSubscriber,
    likedIds,
    toggleLike,
    isAdminLoggedIn,
    isAdminRevealed,
    refreshLetters,
  } = useLetters();
  const showAdminBtn = isAdminLoggedIn || isAdminRevealed;
  const navigate = useNavigate();
  const feedRef = useRef(null);
  const searchInputRef = useRef(null);

  const [activeCategory, setActiveCategory] = useState("Home");
  const [activeTab, setActiveTab] = useState("Latest"); // Latest | Top | Discussions
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [subscribeEmail, setSubscribeEmail] = useState("");
  const [subscribeFeedback, setSubscribeFeedback] = useState(null);
  const [showSubscribeModal, setShowSubscribeModal] = useState(false);

  React.useEffect(() => {
    refreshLetters();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const publishedLetters = useMemo(
    () => letters.filter((item) => item.status !== "draft"),
    [letters]
  );

  const featuredLetter = useMemo(() => {
    const explicit = publishedLetters.find((item) => item.isFeatured);
    return explicit || publishedLetters[0] || null;
  }, [publishedLetters]);

  const popularLetters = useMemo(() => {
    const marked = publishedLetters.filter((item) => item.isPopular);
    if (marked.length >= 3) return marked.slice(0, 6);
    return [...publishedLetters]
      .sort((a, b) => (b.likes || 0) - (a.likes || 0))
      .slice(0, 6);
  }, [publishedLetters]);

  const filteredFeed = useMemo(() => {
    let list = [...publishedLetters];

    if (activeCategory !== "Home") {
      list = list.filter((item) => item.category === activeCategory);
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          (item.subtitle || "").toLowerCase().includes(q) ||
          (item.excerpt || "").toLowerCase().includes(q) ||
          (item.category || "").toLowerCase().includes(q)
      );
    }

    if (activeTab === "Top") {
      list.sort((a, b) => (b.likes || 0) - (a.likes || 0));
    } else if (activeTab === "Discussions") {
      list.sort(
        (a, b) => (b.comments?.length || 0) - (a.comments?.length || 0)
      );
    } else {
      list.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
    }

    return list;
  }, [publishedLetters, activeCategory, searchQuery, activeTab]);

  const scrollToFeed = (tab) => {
    if (tab) setActiveTab(tab);
    feedRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleToggleSearch = () => {
    setSearchOpen((prev) => {
      const next = !prev;
      if (next) {
        setTimeout(() => {
          searchInputRef.current?.focus();
          feedRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      }
      return next;
    });
  };

  const handleSubscribeSubmit = async (e) => {
    e.preventDefault();
    const res = await addSubscriber(subscribeEmail);
    setSubscribeFeedback(res);
    if (res.ok && !res.already) {
      setSubscribeEmail("");
    }
  };

  return (
    <div className="min-h-screen w-full text-white text-left flex flex-col">
      <LettersTopBar
        onSearchToggle={handleToggleSearch}
        onSubscribeClick={() => setShowSubscribeModal(true)}
        onLogoClick={() => {
          setActiveCategory("Home");
          setActiveTab("Latest");
          setSearchQuery("");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />

      {/* Category Sub-navigation Bar (mirrors screenshot structure in portfolio theme) */}
      <nav className="w-full bg-black/50 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto scrollbar-hide">
          <div className="flex items-center justify-start sm:justify-center gap-5 sm:gap-8 min-w-max">
            {["Home", ...categories].map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    if (cat !== "Home") {
                      setTimeout(() => scrollToFeed(), 40);
                    }
                  }}
                  className={`relative py-3.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "text-white"
                      : "text-gray-400 hover:text-gray-200"
                  }`}
                >
                  {cat}
                  {isActive && (
                    <span className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Featured Hero Banner */}
        {featuredLetter && activeCategory === "Home" && !searchQuery.trim() && (
          <section className="mb-12">
            <div
              onClick={() => navigate(`/letters/${featuredLetter.slug}`)}
              className="group relative rounded-3xl border border-[#2b2b2b] overflow-hidden cursor-pointer bg-[rgba(14,14,14,0.8)] backdrop-blur-md transition-all duration-300 hover:border-white/25"
            >
              {/* Portfolio-themed ambient gradient backdrop */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-600/18 via-purple-600/12 to-emerald-500/14" />
              <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-500/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 left-1/4 w-96 h-96 rounded-full bg-purple-500/15 blur-3xl" />

              {/* Full-height Right Half Background Cover Image */}
              <div className="relative md:absolute md:inset-y-0 md:right-0 w-full md:w-1/2 h-64 sm:h-72 md:h-full overflow-hidden">
                {featuredLetter.coverImage ? (
                  <img
                    src={featuredLetter.coverImage}
                    alt={featuredLetter.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#0e1222] via-[#1d1233] to-[#0c221b]" />
                )}
                {/* Smooth edge blend into the dark card background */}
                <div className="pointer-events-none hidden md:block absolute inset-0 bg-gradient-to-r from-[#0e0e14] via-[#0e0e14]/35 to-transparent" />
                <div className="pointer-events-none md:hidden absolute inset-0 bg-gradient-to-t from-[#0e0e14] via-[#0e0e14]/30 to-transparent" />
              </div>

              {/* Left Half Copy */}
              <div className="relative z-10 w-full md:w-1/2 flex flex-col items-start justify-center gap-4 p-7 sm:p-10 lg:p-14 md:min-h-[380px]">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.18em] font-medium bg-white/[0.06] border border-white/10 text-blue-300">
                  <Sparkles className="w-3 h-3" />
                  Featured Letter · {featuredLetter.category}
                </span>
                <h1 className="oswald-400 text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.08] tracking-wide max-w-xl">
                  {featuredLetter.title}
                </h1>
                <p className="text-sm sm:text-base text-gray-300 font-light max-w-lg leading-relaxed">
                  {featuredLetter.subtitle || featuredLetter.excerpt}
                </p>
                <div className="pt-3 flex flex-wrap items-center gap-4">
                  <span className="w-11 h-11 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-105 group-hover:translate-x-1 transition-all duration-200 shadow-lg">
                    <ArrowRight className="w-5 h-5" />
                  </span>
                  <span className="text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold text-white">
                    Read the Latest
                  </span>
                  {isAdminLoggedIn && (
                    <Link
                      to={`/admin?edit=${featuredLetter.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium text-white bg-black/60 hover:bg-black/80 border border-white/20 transition-all"
                    >
                      <PenSquare className="w-3.5 h-3.5 text-purple-400" />
                      Edit
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Most Popular Row */}
        {popularLetters.length > 0 && activeCategory === "Home" && !searchQuery.trim() && (
          <section className="mb-14">
            <div className="flex items-center justify-between mb-5">
              <h2 className="oswald-400 text-xl sm:text-2xl tracking-wide text-white">
                Most Popular
              </h2>
              <button
                type="button"
                onClick={() => scrollToFeed("Top")}
                className="text-xs uppercase tracking-[0.18em] text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                View All
              </button>
            </div>

            <div className="flex gap-5 overflow-x-auto pb-3 scrollbar-hide snap-x">
              {popularLetters.map((item) => (
                <Link
                  key={item.id}
                  to={`/letters/${item.slug}`}
                  className="snap-start shrink-0 w-[280px] sm:w-[300px] group flex items-center justify-between gap-4 p-4 rounded-2xl bg-[rgba(14,14,14,0.7)] border border-[#2b2b2b] hover:bg-[rgba(26,26,26,0.7)] hover:border-gray-600/80 transition-all duration-200"
                >
                  <div className="flex flex-col gap-2 min-w-0">
                    <h3 className="text-sm font-semibold text-gray-100 leading-snug line-clamp-2 group-hover:text-white transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[11px] uppercase tracking-wider text-gray-500 truncate">
                      {formatDisplayDate(item.date)} · {item.author}
                    </p>
                  </div>
                  <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-[#141414]">
                    {item.coverImage ? (
                      <img
                        src={item.coverImage}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-blue-600/30 to-purple-600/30" />
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Main 2-Column Feed Section */}
        <section
          ref={feedRef}
          className="pt-4 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* Left Column: Tabs, Search & Article Feed */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              {/* Segmented Tabs matching screenshot */}
              <div className="inline-flex items-center p-1 rounded-xl bg-[rgba(14,14,14,0.8)] border border-[#2b2b2b]">
                {["Latest", "Top", "Discussions"].map((tab) => {
                  const active = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                        active
                          ? "bg-white/[0.12] text-white shadow-sm"
                          : "text-gray-400 hover:text-gray-200"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleToggleSearch}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-gray-400 hover:text-white hover:bg-white/[0.06] border border-transparent hover:border-[#2b2b2b] transition-all cursor-pointer"
              >
                {searchOpen ? (
                  <>
                    <X className="w-4 h-4" />
                    <span>Close Search</span>
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    <span className="hidden sm:inline">Search</span>
                  </>
                )}
              </button>
            </div>

            {/* Expandable Search Input */}
            {searchOpen && (
              <div className="relative mb-6">
                <Search className="w-4 h-4 text-gray-500 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search letters by title, topic, or keyword..."
                  className="w-full rounded-xl bg-[rgba(255,255,255,0.05)] border border-[#2b2b2b] focus:border-blue-500/60 focus:outline-none text-sm text-white placeholder:text-gray-500 pl-11 pr-10 py-3.5 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}

            {/* Active filter indicator */}
            {(activeCategory !== "Home" || searchQuery.trim()) && (
              <div className="mb-5 flex items-center justify-between text-xs text-gray-400">
                <span>
                  Showing <strong className="text-white">{filteredFeed.length}</strong>{" "}
                  {filteredFeed.length === 1 ? "letter" : "letters"}
                  {activeCategory !== "Home" && (
                    <>
                      {" "}in <strong className="text-blue-400">{activeCategory}</strong>
                    </>
                  )}
                  {searchQuery.trim() && (
                    <>
                      {" "}matching <strong className="text-purple-400">"{searchQuery}"</strong>
                    </>
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("Home");
                    setSearchQuery("");
                  }}
                  className="text-blue-400 hover:text-purple-400 transition-colors cursor-pointer"
                >
                  Reset filter
                </button>
              </div>
            )}

            {/* Article Feed List */}
            {filteredFeed.length === 0 ? (
              <div className="rounded-2xl border border-[#2b2b2b] bg-[rgba(14,14,14,0.6)] p-12 text-center">
                <p className="text-gray-300 text-base mb-2">
                  {letters.length > 0 && publishedLetters.length === 0
                    ? `You have ${letters.length} draft letter(s) waiting to be published.`
                    : "No letters found."}
                </p>
                <p className="text-gray-500 text-sm mb-5">
                  {letters.length > 0 && publishedLetters.length === 0
                    ? "Open Admin Studio and click Publish on your article."
                    : "Try another category or reset your search filter."}
                </p>
                {showAdminBtn && (
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 transition-opacity"
                  >
                    <PenSquare className="w-4 h-4" />
                    Open Admin Studio
                  </Link>
                )}
              </div>
            ) : (
              <div className="divide-y divide-[#2b2b2b]">
                {filteredFeed.map((item) => {
                  const isLiked = likedIds.includes(item.id);
                  return (
                    <article
                      key={item.id}
                      className="group py-6 first:pt-2 flex flex-col-reverse sm:flex-row items-start justify-between gap-5 sm:gap-6"
                    >
                      <div className="flex-1 min-w-0">
                        <Link to={`/letters/${item.slug}`} className="block">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-[11px] uppercase tracking-widest text-blue-400 font-medium">
                              {item.category}
                            </span>
                            {item.isFeatured && (
                              <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                                Featured
                              </span>
                            )}
                          </div>
                          <h3 className="text-lg sm:text-xl font-semibold text-gray-100 leading-snug group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm text-gray-400 font-light leading-relaxed line-clamp-2">
                            {item.subtitle || item.excerpt}
                          </p>
                        </Link>

                        {/* Meta row */}
                        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] uppercase tracking-wider text-gray-500">
                          <span>{formatDisplayDate(item.date)}</span>
                          <span className="text-gray-400">{item.author}</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {item.readTime}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleLike(item.id)}
                            className={`inline-flex items-center gap-1 transition-colors cursor-pointer ${
                              isLiked
                                ? "text-pink-400"
                                : "text-gray-500 hover:text-pink-400"
                            }`}
                          >
                            <Heart
                              className="w-3.5 h-3.5"
                              fill={isLiked ? "currentColor" : "none"}
                            />
                            {item.likes || 0}
                          </button>
                          <Link
                            to={`/letters/${item.slug}#discussions`}
                            className="inline-flex items-center gap-1 text-gray-500 hover:text-blue-400 transition-colors"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            {item.comments?.length || 0}
                          </Link>
                          {isAdminLoggedIn && (
                            <Link
                              to={`/admin?edit=${item.id}`}
                              className="inline-flex items-center gap-1 text-purple-400 hover:text-purple-300 transition-colors"
                            >
                              <PenSquare className="w-3.5 h-3.5" />
                              Edit
                            </Link>
                          )}
                        </div>
                      </div>

                      <Link
                        to={`/letters/${item.slug}`}
                        className="w-full sm:w-44 h-44 sm:h-28 rounded-xl overflow-hidden border border-[#2b2b2b] shrink-0 bg-[#141414] block"
                      >
                        {item.coverImage ? (
                          <img
                            src={item.coverImage}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-blue-600/25 via-purple-600/20 to-pink-600/20" />
                        )}
                      </Link>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Column: Sticky Profile & Subscribe Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="rounded-2xl border border-[#2b2b2b] bg-[rgba(14,14,14,0.8)] backdrop-blur-md p-6">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="relative w-12 h-12 rounded-full bg-gradient-to-r from-blue-700 to-green-500 p-[2px] shrink-0">
                  <img
                    src={myimage}
                    alt="Shashikant Sharma"
                    className="w-full h-full rounded-full object-cover border border-black"
                  />
                  <span className="w-3 h-3 rounded-full bg-green-500 border-2 border-black absolute -right-0.5 bottom-0" />
                </div>
                <div>
                  <h3 className="oswald-400 text-xl tracking-wide text-white leading-none">
                    shashi/letters
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">
                    stay sharp. ship meaningful work.
                  </p>
                </div>
              </div>

              <p className="text-sm text-gray-400 font-light leading-relaxed mb-5">
                Weekly essays on MERN architecture, web security, DevOps, AI
                workflows, and building software from code to company.
              </p>

              <form onSubmit={handleSubscribeSubmit} className="space-y-3">
                <input
                  type="email"
                  required
                  value={subscribeEmail}
                  onChange={(e) => {
                    setSubscribeEmail(e.target.value);
                    if (subscribeFeedback) setSubscribeFeedback(null);
                  }}
                  placeholder="Enter your email..."
                  className="w-full rounded-xl bg-[rgba(255,255,255,0.05)] border border-[#2b2b2b] focus:border-blue-500/60 focus:outline-none px-4 py-3 text-sm text-white placeholder:text-gray-500 transition-colors"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:opacity-95 transition-opacity cursor-pointer"
                >
                  Subscribe Free
                </button>
              </form>

              {subscribeFeedback && (
                <p
                  className={`mt-3 text-xs flex items-center gap-1.5 ${
                    subscribeFeedback.ok ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {subscribeFeedback.ok && (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  )}
                  {subscribeFeedback.message}
                </p>
              )}

              <div className="mt-5 pt-4 border-t border-[#2b2b2b] flex items-center justify-between text-xs text-gray-500">
                <span>{publishedLetters.length} published letters</span>
                <span>{subscribers.length} subscribers</span>
              </div>
            </div>

            {/* Admin Studio Quick Access Card (hidden until unlocked via trigger email or admin login) */}
            {showAdminBtn && (
              <div className="rounded-2xl border border-[#2b2b2b] bg-[rgba(20,20,20,0.5)] p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-white">Creator Studio</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {isAdminLoggedIn
                      ? "Signed in — upload or edit articles."
                      : "Sign in to upload or edit articles."}
                  </p>
                </div>
                <Link
                  to="/admin"
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-white bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 transition-all"
                >
                  <PenSquare className="w-3.5 h-3.5 text-purple-400" />
                  Admin
                </Link>
              </div>
            )}
          </aside>
        </section>
      </main>

      {/* Subscribe Modal */}
      {showSubscribeModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setShowSubscribeModal(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-[#2b2b2b] bg-[#0E0E0E] p-7 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowSubscribeModal(false)}
              className="absolute right-4 top-4 w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={myimage}
                alt="Shashikant Sharma"
                className="w-11 h-11 rounded-full object-cover border-2 border-purple-500"
              />
              <div>
                <h3 className="oswald-400 text-xl tracking-wide text-white">
                  Join Shashi / Letters
                </h3>
                <p className="text-xs text-gray-400">
                  Zero spam. Pure builder essays.
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-400 font-light mb-5 leading-relaxed">
              Get new letters on full-stack engineering, AI workflows, and web
              security delivered when published.
            </p>
            <form onSubmit={handleSubscribeSubmit} className="space-y-3">
              <input
                type="email"
                required
                value={subscribeEmail}
                onChange={(e) => {
                  setSubscribeEmail(e.target.value);
                  if (subscribeFeedback) setSubscribeFeedback(null);
                }}
                placeholder="you@domain.com"
                className="w-full rounded-xl bg-[rgba(255,255,255,0.05)] border border-[#2b2b2b] focus:border-purple-500/60 focus:outline-none px-4 py-3 text-sm text-white placeholder:text-gray-500"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:opacity-95 transition-opacity cursor-pointer"
              >
                Subscribe Now
              </button>
            </form>
            {subscribeFeedback && (
              <p
                className={`mt-3 text-xs flex items-center gap-1.5 ${
                  subscribeFeedback.ok ? "text-green-400" : "text-red-400"
                }`}
              >
                {subscribeFeedback.ok && (
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                )}
                {subscribeFeedback.message}
              </p>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
