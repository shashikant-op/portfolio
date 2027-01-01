import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  Bold,
  CheckCircle2,
  Code,
  Download,
  Edit3,
  ExternalLink,
  Eye,
  FileText,
  FileUp,
  Flame,
  Heading2,
  Heading3,
  Heart,
  Image as ImageIcon,
  Italic,
  List,
  Lock,
  LogOut,
  Minus,
  Plus,
  Quote,
  RotateCcw,
  Save,
  Search,
  Star,
  Tag,
  Trash2,
  Upload,
  Users,
  X,
  Link2,
} from "lucide-react";
import { useLetters } from "../context/LettersContext";
import {
  COVER_PRESETS,
  estimateReadTime,
  formatDisplayDate,
  slugify,
} from "../data/letters";
import MarkdownRenderer from "../component/letters/MarkdownRenderer";
import myimage from "../assets/images/myimages.png";

const EMPTY_FORM = (defaultCategory) => ({
  id: null,
  title: "",
  slug: "",
  subtitle: "",
  excerpt: "",
  category: defaultCategory || "Essays",
  author: "Shashikant Sharma",
  date: new Date().toISOString().slice(0, 10),
  readTime: "",
  coverImage: COVER_PRESETS[0].url,
  coverPublicId: "",
  isFeatured: false,
  isPopular: false,
  status: "published",
  content: "",
});

// Resize uploaded image so it stays compact inside localStorage
function resizeImageToDataUrl(file, maxWidth = 1100, quality = 0.8) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function AdminDashboard() {
  const {
    letters,
    subscribers,
    categories,
    addLetter,
    updateLetter,
    deleteLetter,
    setFeaturedLetter,
    togglePopular,
    toggleStatus,
    removeSubscriber,
    addCategory,
    removeCategory,
    importLettersJson,
    resetToDefaults,
    backendStatus,
    isDbConnected,
    isAdminLoggedIn: isUnlocked,
    verifyAdminPasscode,
    logoutAdmin,
    uploadCoverImage,
    seedDatabase,
  } = useLetters();

  const [searchParams, setSearchParams] = useSearchParams();
  const [passcodeInput, setPasscodeInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingCover, setIsUploadingCover] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);

  const [activeTab, setActiveTab] = useState("articles"); // articles | editor | subscribers | settings
  const [form, setForm] = useState(() => EMPTY_FORM(categories[0]));
  const [slugTouched, setSlugTouched] = useState(false);
  const [editorMode, setEditorMode] = useState("write"); // write | preview
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [toast, setToast] = useState(null);
  const [coverUrlInput, setCoverUrlInput] = useState("");

  const textareaRef = useRef(null);
  const mdFileInputRef = useRef(null);
  const coverFileInputRef = useRef(null);
  const jsonImportRef = useRef(null);

  const showToast = (message, tone = "success") => {
    setToast({ message, tone });
    setTimeout(() => setToast(null), 2800);
  };

  // Support /admin?edit=<id>
  useEffect(() => {
    if (!isUnlocked) return;
    const editId = searchParams.get("edit");
    if (editId) {
      const target = letters.find((l) => l.id === editId);
      if (target) {
        setForm({
          id: target.id,
          title: target.title || "",
          slug: target.slug || "",
          subtitle: target.subtitle || "",
          excerpt: target.excerpt || "",
          category: target.category || categories[0] || "Essays",
          author: target.author || "Shashikant Sharma",
          date: target.date || new Date().toISOString().slice(0, 10),
          readTime: target.readTime || "",
          coverImage: target.coverImage || "",
          isFeatured: Boolean(target.isFeatured),
          isPopular: Boolean(target.isPopular),
          status: target.status || "published",
          content: target.content || "",
        });
        setSlugTouched(true);
        setCoverUrlInput(
          target.coverImage?.startsWith("http") ? target.coverImage : ""
        );
        setActiveTab("editor");
      }
      setSearchParams({}, { replace: true });
    }
  }, [isUnlocked, searchParams, letters, categories, setSearchParams]);

  const stats = useMemo(() => {
    const published = letters.filter((l) => l.status !== "draft").length;
    const drafts = letters.length - published;
    const totalLikes = letters.reduce((acc, l) => acc + (l.likes || 0), 0);
    return {
      total: letters.length,
      published,
      drafts,
      totalLikes,
      subscribers: subscribers.length,
    };
  }, [letters, subscribers]);

  const filteredLetters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return letters.filter((item) => {
      if (statusFilter === "published" && item.status === "draft") return false;
      if (statusFilter === "draft" && item.status !== "draft") return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        (item.category || "").toLowerCase().includes(q) ||
        (item.slug || "").toLowerCase().includes(q)
      );
    });
  }, [letters, searchQuery, statusFilter]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoggingIn(true);
    try {
      const res = await verifyAdminPasscode(passcodeInput);
      if (res.ok) {
        setAuthError("");
      } else {
        setAuthError(res.error || "Incorrect passcode. Try again.");
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    setPasscodeInput("");
  };

  const startNewArticle = () => {
    setForm(EMPTY_FORM(categories[0]));
    setSlugTouched(false);
    setCoverUrlInput("");
    setEditorMode("write");
    setActiveTab("editor");
  };

  const startEditArticle = (article) => {
    setForm({
      id: article.id,
      title: article.title || "",
      slug: article.slug || "",
      subtitle: article.subtitle || "",
      excerpt: article.excerpt || "",
      category: article.category || categories[0] || "Essays",
      author: article.author || "Shashikant Sharma",
      date: article.date || new Date().toISOString().slice(0, 10),
      readTime: article.readTime || "",
      coverImage: article.coverImage || "",
      coverPublicId: article.coverPublicId || "",
      isFeatured: Boolean(article.isFeatured),
      isPopular: Boolean(article.isPopular),
      status: article.status || "published",
      content: article.content || "",
    });
    setSlugTouched(true);
    setCoverUrlInput(
      article.coverImage?.startsWith("http") ? article.coverImage : ""
    );
    setEditorMode("write");
    setActiveTab("editor");
  };

  const handleSaveArticle = async (targetStatus) => {
    if (!form.title.trim()) {
      showToast("Please add an article title.", "error");
      return;
    }
    if (!form.content.trim()) {
      showToast("Please write or upload article content.", "error");
      return;
    }

    const payload = {
      ...form,
      status: targetStatus || form.status,
      slug: slugify(form.slug || form.title),
      readTime: form.readTime.trim() || estimateReadTime(form.content),
    };

    setIsSaving(true);
    try {
      if (form.id) {
        await updateLetter(form.id, payload);
        showToast(
          payload.status === "draft"
            ? "Draft updated successfully."
            : isDbConnected
            ? "Article updated in MongoDB!"
            : "Article updated & published!"
        );
      } else {
        const created = await addLetter(payload);
        if (created) {
          setForm((prev) => ({
            ...prev,
            id: created.id,
            slug: created.slug,
          }));
        }
        showToast(
          payload.status === "draft"
            ? "Saved to drafts."
            : isDbConnected
            ? "New article saved to MongoDB!"
            : "New article published to Letters!"
        );
      }
      setActiveTab("articles");
    } catch (err) {
      showToast(err.message || "Failed to save article.", "error");
    } finally {
      setIsSaving(false);
    }
  };

  // Insert markdown snippet at cursor position
  const insertMarkdown = (before, after = "", placeholder = "") => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const current = form.content;
    const selected = current.slice(start, end) || placeholder;
    const next =
      current.slice(0, start) + before + selected + after + current.slice(end);
    setForm((prev) => ({ ...prev, content: next }));
    setTimeout(() => {
      el.focus();
      const cursorPos = start + before.length + selected.length;
      el.setSelectionRange(cursorPos, cursorPos);
    }, 0);
  };

  // Upload .md / .txt article file
  const handleArticleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const lines = text.split(/\r?\n/);
      let nextTitle = form.title;
      let nextContent = text;

      if (!nextTitle && lines[0]?.startsWith("# ")) {
        nextTitle = lines[0].slice(2).trim();
        nextContent = lines.slice(1).join("\n").trim();
      } else if (!nextTitle) {
        nextTitle = file.name.replace(/\.(md|markdown|txt)$/i, "").replace(/[-_]+/g, " ");
      }

      setForm((prev) => ({
        ...prev,
        title: nextTitle,
        slug: slugTouched ? prev.slug : slugify(nextTitle),
        content: nextContent,
        readTime: estimateReadTime(nextContent),
      }));
      showToast(`Loaded "${file.name}" into editor.`);
    } catch {
      showToast("Failed to read file.", "error");
    } finally {
      e.target.value = "";
    }
  };

  // Upload cover image file (sends to Cloudinary via /api/upload when configured)
  const handleCoverUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingCover(true);
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      const uploaded = await uploadCoverImage(dataUrl);
      setForm((prev) => ({
        ...prev,
        coverImage: uploaded.url,
        coverPublicId: uploaded.publicId || "",
      }));
      setCoverUrlInput(uploaded.uploadedToCloud ? uploaded.url : "");
      showToast(
        uploaded.uploadedToCloud
          ? "Photo uploaded to Cloudinary!"
          : "Cover image loaded locally (configure Cloudinary to store in cloud)."
      );
    } catch (err) {
      showToast(err.message || "Could not upload image file.", "error");
    } finally {
      setIsUploadingCover(false);
      e.target.value = "";
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(letters, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `shashi-letters-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Backup JSON exported.");
  };

  const handleImportJson = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const ok = importLettersJson(parsed);
      if (ok) showToast("Articles imported successfully!");
      else showToast("Invalid JSON format.", "error");
    } catch {
      showToast("Could not parse JSON file.", "error");
    } finally {
      e.target.value = "";
    }
  };

  const handleExportSubscribersCsv = () => {
    const csv = [
      "email,joinedAt",
      ...subscribers.map((s) => `${s.email},${s.joinedAt}`),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `shashi-letters-subscribers-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Subscribers CSV exported.");
  };

  // Locked screen
  if (!isUnlocked) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-16 text-white text-left">
        <div className="w-full max-w-md rounded-3xl border border-[#2b2b2b] bg-[rgba(14,14,14,0.85)] backdrop-blur-xl p-8 relative overflow-hidden">
          <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-purple-600/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-blue-600/20 blur-3xl" />

          <div className="relative">
            <Link
              to="/letters"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-gray-400 hover:text-white transition-colors mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Letters
            </Link>

            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-500/25 to-purple-500/25 border border-white/10 flex items-center justify-center">
                <Lock className="w-5 h-5 text-blue-300" />
              </div>
              <div>
                <h1 className="oswald-400 text-2xl tracking-wide text-white leading-none">
                  Admin Studio
                </h1>
                <p className="text-xs text-gray-400 mt-1">
                  Shashi / Letters Dashboard
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-400 font-light mb-6 leading-relaxed">
              Enter your passcode to upload, edit, feature, and manage articles
              on your Letters section.
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
                  Passcode
                </label>
                <input
                  type="password"
                  autoFocus
                  value={passcodeInput}
                  onChange={(e) => {
                    setPasscodeInput(e.target.value);
                    if (authError) setAuthError("");
                  }}
                  placeholder="Enter admin passcode"
                  className="w-full rounded-xl bg-[rgba(255,255,255,0.05)] border border-[#2b2b2b] focus:border-purple-500/60 focus:outline-none px-4 py-3 text-sm text-white placeholder:text-gray-500"
                />
                {authError && (
                  <p className="mt-2 text-xs text-red-400">{authError}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:opacity-95 transition-opacity cursor-pointer disabled:opacity-60"
              >
                {isLoggingIn ? "Verifying..." : "Unlock Dashboard"}
              </button>
            </form>

            <p className="mt-5 text-[11px] text-gray-500 leading-relaxed">
              {backendStatus.apiAvailable
                ? "Verified securely on the server via ADMIN_PASSWORD."
                : "Running in local mode — add Vercel env vars for MongoDB & Cloudinary."}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full text-white text-left flex flex-col">
      {/* Admin Top Bar */}
      <header className="sticky top-0 z-50 w-full bg-black/85 backdrop-blur-xl border-b border-[#2b2b2b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={myimage}
              alt="Shashikant Sharma"
              className="w-9 h-9 rounded-full object-cover border-2 border-purple-500/70 shrink-0"
            />
            <div className="min-w-0">
              <p className="oswald-400 text-lg tracking-[0.14em] uppercase text-white leading-none truncate">
                Admin <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">/</span> Studio
              </p>
              <p className="text-[11px] text-gray-500 hidden sm:flex items-center gap-2 mt-0.5">
                <span
                  className={`inline-block w-1.5 h-1.5 rounded-full ${
                    isDbConnected ? "bg-green-400" : "bg-amber-400"
                  }`}
                />
                <span>
                  {isDbConnected ? "MongoDB" : "Local"} ·{" "}
                  {backendStatus.cloudinaryConfigured
                    ? "Cloudinary Ready"
                    : "Local Media"}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/letters"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm text-gray-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-[#2b2b2b] transition-all"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">View Letters</span>
            </Link>
            <button
              type="button"
              onClick={startNewArticle}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>New Article</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              title="Lock dashboard"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/[0.08] border border-transparent hover:border-[#2b2b2b] transition-all cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-[120] flex items-center gap-2 px-4 py-3 rounded-xl border backdrop-blur-xl shadow-2xl text-sm bg-[rgba(14,14,14,0.95)] border-[#2b2b2b]">
          <CheckCircle2
            className={`w-4 h-4 shrink-0 ${
              toast.tone === "error" ? "text-red-400" : "text-green-400"
            }`}
          />
          <span className="text-white">{toast.message}</span>
        </div>
      )}

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="rounded-2xl border border-[#2b2b2b] bg-[rgba(14,14,14,0.75)] p-5">
            <div className="flex items-center justify-between text-gray-400 mb-2">
              <span className="text-xs uppercase tracking-widest">Published</span>
              <FileText className="w-4 h-4 text-blue-400" />
            </div>
            <p className="oswald-400 text-3xl text-white">{stats.published}</p>
            <p className="text-xs text-gray-500 mt-1">{stats.total} total letters</p>
          </div>

          <div className="rounded-2xl border border-[#2b2b2b] bg-[rgba(14,14,14,0.75)] p-5">
            <div className="flex items-center justify-between text-gray-400 mb-2">
              <span className="text-xs uppercase tracking-widest">Drafts</span>
              <Edit3 className="w-4 h-4 text-amber-400" />
            </div>
            <p className="oswald-400 text-3xl text-white">{stats.drafts}</p>
            <p className="text-xs text-gray-500 mt-1">Unpublished works</p>
          </div>

          <div className="rounded-2xl border border-[#2b2b2b] bg-[rgba(14,14,14,0.75)] p-5">
            <div className="flex items-center justify-between text-gray-400 mb-2">
              <span className="text-xs uppercase tracking-widest">Total Likes</span>
              <Heart className="w-4 h-4 text-pink-400" />
            </div>
            <p className="oswald-400 text-3xl text-white">{stats.totalLikes}</p>
            <p className="text-xs text-gray-500 mt-1">Across all letters</p>
          </div>

          <div className="rounded-2xl border border-[#2b2b2b] bg-[rgba(14,14,14,0.75)] p-5">
            <div className="flex items-center justify-between text-gray-400 mb-2">
              <span className="text-xs uppercase tracking-widest">Subscribers</span>
              <Users className="w-4 h-4 text-green-400" />
            </div>
            <p className="oswald-400 text-3xl text-white">{stats.subscribers}</p>
            <p className="text-xs text-gray-500 mt-1">Newsletter list</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 border-b border-[#2b2b2b] scrollbar-hide">
          {[
            { id: "articles", label: "All Articles", icon: FileText },
            {
              id: "editor",
              label: form.id ? "Edit Article" : "Write / Upload",
              icon: Upload,
            },
            { id: "subscribers", label: "Subscribers", icon: Users },
            { id: "settings", label: "Categories & Backup", icon: Tag },
          ].map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-sm font-medium whitespace-nowrap transition-all cursor-pointer border-b-2 ${
                  active
                    ? "text-white border-purple-500 bg-white/[0.04]"
                    : "text-gray-400 border-transparent hover:text-gray-200 hover:bg-white/[0.02]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: ARTICLES MANAGER */}
        {activeTab === "articles" && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles..."
                  className="w-full rounded-xl bg-[rgba(255,255,255,0.05)] border border-[#2b2b2b] focus:border-blue-500/60 focus:outline-none pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-gray-500"
                />
              </div>

              <div className="inline-flex items-center p-1 rounded-xl bg-[#0E0E0E] border border-[#2b2b2b] self-start">
                {["all", "published", "draft"].map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs capitalize font-medium transition-colors cursor-pointer ${
                      statusFilter === status
                        ? "bg-white/[0.12] text-white"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {filteredLetters.length === 0 ? (
              <div className="rounded-2xl border border-[#2b2b2b] bg-[rgba(14,14,14,0.6)] p-12 text-center">
                <p className="text-gray-300 mb-3">No matching articles.</p>
                <button
                  type="button"
                  onClick={startNewArticle}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-purple-500 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Create Your First Letter
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredLetters.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-[#2b2b2b] bg-[rgba(14,14,14,0.75)] hover:border-gray-600/80 transition-all p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="flex items-start sm:items-center gap-4 min-w-0">
                      <div className="w-20 h-14 rounded-xl overflow-hidden border border-[#2b2b2b] bg-[#141414] shrink-0">
                        {item.coverImage ? (
                          <img
                            src={item.coverImage}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-blue-600/30 to-purple-600/30" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/25">
                            {item.category}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleStatus(item.id)}
                            title="Click to toggle status"
                            className={`text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full border cursor-pointer transition-colors ${
                              item.status === "draft"
                                ? "bg-amber-500/15 text-amber-300 border-amber-500/30"
                                : "bg-green-500/15 text-green-300 border-green-500/30"
                            }`}
                          >
                            {item.status === "draft" ? "Draft" : "Published"}
                          </button>
                          {item.isFeatured && (
                            <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                              Hero
                            </span>
                          )}
                          {item.isPopular && (
                            <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-pink-500/15 text-pink-300 border border-pink-500/30">
                              Popular
                            </span>
                          )}
                        </div>
                        <h3 className="text-sm sm:text-base font-semibold text-white truncate">
                          {item.title}
                        </h3>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {formatDisplayDate(item.date)} · {item.readTime} ·{" "}
                          {item.likes || 0} likes · {item.comments?.length || 0} replies
                        </p>
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setFeaturedLetter(item.id);
                          showToast(`"${item.title}" is now the Hero Banner.`);
                        }}
                        title="Set as Hero Featured Banner"
                        className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                          item.isFeatured
                            ? "bg-purple-500/20 border-purple-500/40 text-purple-300"
                            : "bg-white/[0.04] border-[#2b2b2b] text-gray-400 hover:text-purple-300"
                        }`}
                      >
                        <Star
                          className="w-4 h-4"
                          fill={item.isFeatured ? "currentColor" : "none"}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          togglePopular(item.id);
                          showToast(
                            item.isPopular
                              ? "Removed from Most Popular."
                              : "Added to Most Popular!"
                          );
                        }}
                        title="Toggle Most Popular"
                        className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                          item.isPopular
                            ? "bg-pink-500/20 border-pink-500/40 text-pink-300"
                            : "bg-white/[0.04] border-[#2b2b2b] text-gray-400 hover:text-pink-300"
                        }`}
                      >
                        <Flame className="w-4 h-4" />
                      </button>

                      <Link
                        to={`/letters/${item.slug}`}
                        title="Preview article"
                        className="p-2 rounded-lg border bg-white/[0.04] border-[#2b2b2b] text-gray-400 hover:text-white transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => startEditArticle(item)}
                        title="Edit article"
                        className="p-2 rounded-lg border bg-white/[0.04] border-[#2b2b2b] text-gray-400 hover:text-blue-300 transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>

                      {confirmDeleteId === item.id ? (
                        <div className="inline-flex items-center gap-1 ml-1">
                          <button
                            type="button"
                            onClick={() => {
                              deleteLetter(item.id);
                              setConfirmDeleteId(null);
                              showToast("Article deleted.");
                            }}
                            className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-red-500/80 text-white hover:bg-red-500 cursor-pointer"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-white cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(item.id)}
                          title="Delete article"
                          className="p-2 rounded-lg border bg-white/[0.04] border-[#2b2b2b] text-gray-400 hover:text-red-400 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: WRITE / UPLOAD ARTICLE EDITOR */}
        {activeTab === "editor" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Main Editor Column */}
            <div className="lg:col-span-8 space-y-5">
              <div className="rounded-2xl border border-[#2b2b2b] bg-[rgba(14,14,14,0.8)] p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="oswald-400 text-2xl tracking-wide text-white">
                    {form.id ? "Edit Article" : "Write or Upload Article"}
                  </h2>
                  <div className="flex items-center gap-2">
                    <input
                      ref={mdFileInputRef}
                      type="file"
                      accept=".md,.markdown,.txt"
                      onChange={handleArticleFileUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => mdFileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-white/[0.06] hover:bg-white/[0.12] border border-[#2b2b2b] text-gray-200 transition-colors cursor-pointer"
                    >
                      <FileUp className="w-3.5 h-3.5 text-blue-400" />
                      Upload .md / .txt
                    </button>
                    {form.id && (
                      <button
                        type="button"
                        onClick={startNewArticle}
                        className="px-3 py-2 rounded-xl text-xs text-gray-400 hover:text-white border border-[#2b2b2b] cursor-pointer"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-400 mb-1.5">
                    Article Title *
                  </label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((prev) => ({
                        ...prev,
                        title: val,
                        slug: slugTouched ? prev.slug : slugify(val),
                      }));
                    }}
                    placeholder="e.g. How to build scalable MERN systems in 2027"
                    className="w-full rounded-xl bg-[rgba(255,255,255,0.05)] border border-[#2b2b2b] focus:border-blue-500/60 focus:outline-none px-4 py-3 text-base text-white placeholder:text-gray-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-400 mb-1.5">
                      URL Slug
                    </label>
                    <input
                      type="text"
                      value={form.slug}
                      onChange={(e) => {
                        setSlugTouched(true);
                        setForm((prev) => ({ ...prev, slug: e.target.value }));
                      }}
                      placeholder="auto-generated-from-title"
                      className="w-full rounded-xl bg-[rgba(255,255,255,0.05)] border border-[#2b2b2b] focus:border-blue-500/60 focus:outline-none px-4 py-2.5 text-sm text-gray-200 placeholder:text-gray-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-400 mb-1.5">
                      Subtitle / Hook
                    </label>
                    <input
                      type="text"
                      value={form.subtitle}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, subtitle: e.target.value }))
                      }
                      placeholder="Short punchy line under the headline"
                      className="w-full rounded-xl bg-[rgba(255,255,255,0.05)] border border-[#2b2b2b] focus:border-blue-500/60 focus:outline-none px-4 py-2.5 text-sm text-white placeholder:text-gray-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-400 mb-1.5">
                    Short Excerpt (shown in feed cards)
                  </label>
                  <textarea
                    rows={2}
                    value={form.excerpt}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, excerpt: e.target.value }))
                    }
                    placeholder="One or two sentences summarizing why readers should open this letter..."
                    className="w-full rounded-xl bg-[rgba(255,255,255,0.05)] border border-[#2b2b2b] focus:border-blue-500/60 focus:outline-none px-4 py-2.5 text-sm text-white placeholder:text-gray-500 resize-none"
                  />
                </div>
              </div>

              {/* Markdown Content Editor + Live Preview */}
              <div className="rounded-2xl border border-[#2b2b2b] bg-[rgba(14,14,14,0.8)] overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[#2b2b2b] bg-white/[0.02]">
                  {/* Write / Preview Switch */}
                  <div className="inline-flex items-center p-0.5 rounded-lg bg-black/50 border border-[#2b2b2b]">
                    <button
                      type="button"
                      onClick={() => setEditorMode("write")}
                      className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                        editorMode === "write"
                          ? "bg-white/[0.14] text-white"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      Write
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditorMode("preview")}
                      className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                        editorMode === "preview"
                          ? "bg-white/[0.14] text-white"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      Live Preview
                    </button>
                  </div>

                  {/* Formatting Toolbar */}
                  {editorMode === "write" && (
                    <div className="flex flex-wrap items-center gap-1">
                      {[
                        {
                          icon: Heading2,
                          title: "Heading 2",
                          action: () => insertMarkdown("## ", "", "Section Heading"),
                        },
                        {
                          icon: Heading3,
                          title: "Heading 3",
                          action: () => insertMarkdown("### ", "", "Subheading"),
                        },
                        {
                          icon: Bold,
                          title: "Bold",
                          action: () => insertMarkdown("**", "**", "bold text"),
                        },
                        {
                          icon: Italic,
                          title: "Italic",
                          action: () => insertMarkdown("*", "*", "italic text"),
                        },
                        {
                          icon: Quote,
                          title: "Quote",
                          action: () => insertMarkdown("> ", "", "Memorable takeaway"),
                        },
                        {
                          icon: List,
                          title: "Bullet list",
                          action: () => insertMarkdown("- ", "", "List item"),
                        },
                        {
                          icon: Code,
                          title: "Code block",
                          action: () =>
                            insertMarkdown("```js\n", "\n```", "// your code here"),
                        },
                        {
                          icon: Link2,
                          title: "Link",
                          action: () =>
                            insertMarkdown("[", "](https://example.com)", "Link label"),
                        },
                        {
                          icon: Minus,
                          title: "Divider",
                          action: () => insertMarkdown("\n---\n"),
                        },
                      ].map(({ icon: Icon, title, action }) => (
                        <button
                          key={title}
                          type="button"
                          onClick={action}
                          title={title}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                        >
                          <Icon className="w-4 h-4" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {editorMode === "write" ? (
                  <textarea
                    ref={textareaRef}
                    rows={16}
                    value={form.content}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, content: e.target.value }))
                    }
                    placeholder={`## Start with a bold idea...\n\nWrite your article using Markdown (headings, **bold**, *italic*, > quotes, - lists, and \`\`\`code blocks\`\`\`).\n\nYou can also click "Upload .md / .txt" above to import an existing article file.`}
                    className="w-full bg-transparent focus:outline-none p-5 text-sm sm:text-[15px] text-gray-200 placeholder:text-gray-600 leading-relaxed font-mono resize-y min-h-[340px]"
                  />
                ) : (
                  <div className="p-6 min-h-[340px]">
                    {form.title && (
                      <h1 className="oswald-400 text-3xl text-white mb-2">
                        {form.title}
                      </h1>
                    )}
                    {form.subtitle && (
                      <p className="text-gray-400 font-light mb-6 pb-4 border-b border-[#2b2b2b]">
                        {form.subtitle}
                      </p>
                    )}
                    {form.content ? (
                      <MarkdownRenderer content={form.content} />
                    ) : (
                      <p className="text-sm text-gray-500 italic">
                        Nothing to preview yet. Write some content in the Write tab.
                      </p>
                    )}
                  </div>
                )}

                <div className="px-5 py-2.5 border-t border-[#2b2b2b] bg-white/[0.02] flex items-center justify-between text-xs text-gray-500">
                  <span>
                    {form.content.trim().split(/\s+/).filter(Boolean).length} words
                  </span>
                  <span>Est. {estimateReadTime(form.content)}</span>
                </div>
              </div>
            </div>

            {/* Right Metadata & Cover Column */}
            <div className="lg:col-span-4 space-y-5">
              {/* Publish Actions Card */}
              <div className="rounded-2xl border border-[#2b2b2b] bg-[rgba(14,14,14,0.8)] p-5 space-y-4">
                <h3 className="oswald-400 text-lg tracking-wide text-white">
                  Publishing Settings
                </h3>

                <div className="grid grid-cols-1 gap-3">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-400 mb-1.5">
                      Category
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, category: e.target.value }))
                      }
                      className="w-full rounded-xl bg-[#141418] border border-[#2b2b2b] focus:border-blue-500/60 focus:outline-none px-3.5 py-2.5 text-sm text-white"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-400 mb-1.5">
                      Author
                    </label>
                    <input
                      type="text"
                      value={form.author}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, author: e.target.value }))
                      }
                      className="w-full rounded-xl bg-[rgba(255,255,255,0.05)] border border-[#2b2b2b] focus:border-blue-500/60 focus:outline-none px-3.5 py-2.5 text-sm text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-400 mb-1.5">
                        Date
                      </label>
                      <input
                        type="date"
                        value={form.date}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, date: e.target.value }))
                        }
                        className="w-full rounded-xl bg-[#141418] border border-[#2b2b2b] focus:border-blue-500/60 focus:outline-none px-3 py-2.5 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-400 mb-1.5">
                        Read Time
                      </label>
                      <input
                        type="text"
                        value={form.readTime}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, readTime: e.target.value }))
                        }
                        placeholder="Auto"
                        className="w-full rounded-xl bg-[rgba(255,255,255,0.05)] border border-[#2b2b2b] focus:border-blue-500/60 focus:outline-none px-3 py-2.5 text-xs text-white placeholder:text-gray-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Placement Toggles */}
                <div className="space-y-2.5 pt-2 border-t border-[#2b2b2b]">
                  <label className="flex items-center justify-between gap-2 text-sm text-gray-300 cursor-pointer">
                    <span className="inline-flex items-center gap-2">
                      <Star className="w-4 h-4 text-purple-400" />
                      Feature in Hero Banner
                    </span>
                    <input
                      type="checkbox"
                      checked={form.isFeatured}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          isFeatured: e.target.checked,
                        }))
                      }
                      className="accent-purple-500 w-4 h-4"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm text-gray-300 cursor-pointer">
                    <span className="inline-flex items-center gap-2">
                      <Flame className="w-4 h-4 text-pink-400" />
                      Show in Most Popular
                    </span>
                    <input
                      type="checkbox"
                      checked={form.isPopular}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          isPopular: e.target.checked,
                        }))
                      }
                      className="accent-pink-500 w-4 h-4"
                    />
                  </label>
                </div>

                <div className="pt-2 flex flex-col gap-2.5">
                  <button
                    type="button"
                    disabled={isSaving || isUploadingCover}
                    onClick={() => handleSaveArticle("published")}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:opacity-95 transition-opacity cursor-pointer disabled:opacity-60"
                  >
                    <Save className="w-4 h-4" />
                    {isSaving
                      ? "Saving..."
                      : form.id
                      ? "Update & Publish"
                      : "Publish Article"}
                  </button>
                  <button
                    type="button"
                    disabled={isSaving || isUploadingCover}
                    onClick={() => handleSaveArticle("draft")}
                    className="w-full py-2.5 rounded-xl text-sm font-medium text-gray-300 bg-white/[0.05] hover:bg-white/[0.1] border border-[#2b2b2b] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    Save as Draft
                  </button>
                </div>
              </div>

              {/* Cover Image Upload & Presets */}
              <div className="rounded-2xl border border-[#2b2b2b] bg-[rgba(14,14,14,0.8)] p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="oswald-400 text-lg tracking-wide text-white flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-blue-400" />
                    Cover Image
                  </h3>
                  <input
                    ref={coverFileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleCoverUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    disabled={isUploadingCover}
                    onClick={() => coverFileInputRef.current?.click()}
                    className="text-xs text-blue-400 hover:text-purple-400 font-medium cursor-pointer disabled:opacity-50"
                  >
                    {isUploadingCover
                      ? "Uploading..."
                      : backendStatus.cloudinaryConfigured
                      ? "Upload to Cloudinary"
                      : "Upload file"}
                  </button>
                </div>

                {/* Live Cover Preview */}
                <div className="w-full h-36 rounded-xl overflow-hidden border border-[#2b2b2b] bg-[#141414]">
                  {form.coverImage ? (
                    <img
                      src={form.coverImage}
                      alt="Cover preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-gray-500">
                      No cover selected
                    </div>
                  )}
                </div>

                {/* Paste URL */}
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={coverUrlInput}
                    onChange={(e) => setCoverUrlInput(e.target.value)}
                    placeholder="Or paste image URL..."
                    className="flex-1 min-w-0 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[#2b2b2b] focus:border-blue-500/60 focus:outline-none px-3 py-2 text-xs text-white placeholder:text-gray-500"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!coverUrlInput.trim()) return;
                      setForm((prev) => ({
                        ...prev,
                        coverImage: coverUrlInput.trim(),
                      }));
                      showToast("Cover URL applied.");
                    }}
                    className="px-3 py-2 rounded-xl text-xs font-medium bg-white/[0.08] hover:bg-white/[0.15] border border-[#2b2b2b] cursor-pointer"
                  >
                    Apply
                  </button>
                </div>

                {/* Built-in Theme Presets */}
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-gray-500 mb-2">
                    Theme Presets
                  </p>
                  <div className="grid grid-cols-5 gap-2">
                    {COVER_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setForm((prev) => ({ ...prev, coverImage: preset.url }));
                          setCoverUrlInput("");
                        }}
                        title={preset.name}
                        className={`h-10 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                          form.coverImage === preset.url
                            ? "border-purple-400 ring-2 ring-purple-500/40"
                            : "border-[#2b2b2b] opacity-75 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={preset.url}
                          alt={preset.name}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SUBSCRIBERS */}
        {activeTab === "subscribers" && (
          <div className="rounded-2xl border border-[#2b2b2b] bg-[rgba(14,14,14,0.8)] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="oswald-400 text-2xl tracking-wide text-white">
                  Newsletter Subscribers ({subscribers.length})
                </h2>
                <p className="text-xs text-gray-400 mt-1">
                  Emails collected from the Subscribe form on your Letters page.
                </p>
              </div>
              <button
                type="button"
                onClick={handleExportSubscribersCsv}
                disabled={subscribers.length === 0}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-white/[0.06] hover:bg-white/[0.12] border border-[#2b2b2b] text-white disabled:opacity-40 cursor-pointer"
              >
                <Download className="w-4 h-4 text-green-400" />
                Export CSV
              </button>
            </div>

            {subscribers.length === 0 ? (
              <p className="text-sm text-gray-500 py-8 text-center">
                No subscribers yet.
              </p>
            ) : (
              <div className="divide-y divide-[#2b2b2b]">
                {subscribers.map((sub) => (
                  <div
                    key={sub.id}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm text-white font-medium">{sub.email}</p>
                      <p className="text-xs text-gray-500">
                        Joined {formatDisplayDate(sub.joinedAt)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        removeSubscriber(sub.id);
                        showToast("Subscriber removed.");
                      }}
                      className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-white/[0.05] transition-colors cursor-pointer"
                      title="Remove subscriber"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: CATEGORIES & BACKUP */}
        {activeTab === "settings" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Categories */}
            <div className="rounded-2xl border border-[#2b2b2b] bg-[rgba(14,14,14,0.8)] p-6 space-y-5">
              <div>
                <h2 className="oswald-400 text-2xl tracking-wide text-white">
                  Categories
                </h2>
                <p className="text-xs text-gray-400 mt-1">
                  These tabs appear in the top sub-navigation bar on Letters.
                </p>
              </div>

              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!newCategoryName.trim()) return;
                  try {
                    const ok = await addCategory(newCategoryName);
                    if (ok) {
                      setNewCategoryName("");
                      showToast("Category added.");
                    } else {
                      showToast("Category already exists.", "error");
                    }
                  } catch (err) {
                    showToast(err.message || "Could not add category.", "error");
                  }
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="New category name..."
                  className="flex-1 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[#2b2b2b] focus:border-blue-500/60 focus:outline-none px-4 py-2.5 text-sm text-white placeholder:text-gray-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-purple-500 cursor-pointer"
                >
                  Add
                </button>
              </form>

              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <span
                    key={cat}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/[0.06] border border-[#2b2b2b] text-gray-200"
                  >
                    {cat}
                    {categories.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          removeCategory(cat);
                          showToast(`Removed "${cat}".`);
                        }}
                        className="text-gray-500 hover:text-red-400 cursor-pointer"
                        title={`Remove ${cat}`}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </span>
                ))}
              </div>
            </div>

            {/* Backup & Restore */}
            <div className="rounded-2xl border border-[#2b2b2b] bg-[rgba(14,14,14,0.8)] p-6 space-y-5">
              <div>
                <h2 className="oswald-400 text-2xl tracking-wide text-white">
                  Data & Backup
                </h2>
                <p className="text-xs text-gray-400 mt-1">
                  {isDbConnected ? (
                    <>
                      Connected to <span className="text-green-400 font-medium">MongoDB Atlas</span>
                      {backendStatus.cloudinaryConfigured && (
                        <> + <span className="text-blue-400 font-medium">Cloudinary</span></>
                      )}
                      . Export a JSON backup anytime.
                    </>
                  ) : (
                    <>
                      Currently in <span className="text-amber-300 font-medium">localStorage</span>{" "}
                      fallback mode. Set <code className="text-gray-300">MONGODB_URI</code> (or{" "}
                      <code className="text-gray-300">MONGO_URI</code>) and real Cloudinary env
                      vars in Vercel / <code className="text-gray-300">.env.local</code> to persist
                      in the cloud.
                      {backendStatus.dbError && (
                        <span className="block mt-2 text-red-400">
                          DB Error: {backendStatus.dbError}
                        </span>
                      )}
                    </>
                  )}
                </p>
              </div>

              <div className="space-y-3">
                {isDbConnected && (
                  <button
                    type="button"
                    disabled={isSeeding}
                    onClick={async () => {
                      setIsSeeding(true);
                      try {
                        const res = await seedDatabase();
                        showToast(
                          `Seeded ${res.insertedLetters} new letters & ${res.insertedSubscribers} subscribers to MongoDB.`
                        );
                      } catch (err) {
                        showToast(err.message || "Seed failed.", "error");
                      } finally {
                        setIsSeeding(false);
                      }
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-blue-500/80 to-purple-500/80 hover:from-blue-500 hover:to-purple-500 border border-white/10 transition-all cursor-pointer disabled:opacity-60"
                  >
                    <Upload className="w-4 h-4" />
                    {isSeeding
                      ? "Seeding MongoDB..."
                      : "Seed Dummy Articles to MongoDB"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium text-white bg-white/[0.06] hover:bg-white/[0.12] border border-[#2b2b2b] transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4 text-blue-400" />
                  Export All Articles (JSON)
                </button>

                <input
                  ref={jsonImportRef}
                  type="file"
                  accept="application/json"
                  onChange={handleImportJson}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => jsonImportRef.current?.click()}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium text-white bg-white/[0.06] hover:bg-white/[0.12] border border-[#2b2b2b] transition-colors cursor-pointer"
                >
                  <Upload className="w-4 h-4 text-purple-400" />
                  Import Articles Backup (JSON)
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (
                      window.confirm(
                        "Reset all letters, categories, and subscribers back to the initial dummy data?"
                      )
                    ) {
                      resetToDefaults();
                      showToast("Reset to default dummy data.");
                    }
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset to Default Dummy Data
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
