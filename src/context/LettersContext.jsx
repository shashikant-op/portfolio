import React, { createContext, useContext, useEffect, useState } from "react";
import {
  DEFAULT_CATEGORIES,
  INITIAL_LETTERS,
  INITIAL_SUBSCRIBERS,
  estimateReadTime,
  slugify,
} from "../data/letters";
import { api, setStoredAdminPassword } from "../lib/api";

const LETTERS_STORAGE_KEY = "shashi_portfolio_letters_v1";
const SUBSCRIBERS_STORAGE_KEY = "shashi_portfolio_subscribers_v1";
const CATEGORIES_STORAGE_KEY = "shashi_portfolio_categories_v1";
const LIKED_STORAGE_KEY = "shashi_portfolio_liked_v1";
const ADMIN_SESSION_KEY = "shashi_admin_unlocked_v1";
const ADMIN_REVEALED_KEY = "shashi_admin_revealed_v1";
const ADMIN_TRIGGER_EMAIL = (
  import.meta.env.VITE_ADMIN_EMAIL || "sharmashashikantqwe@gmail.com"
)
  .trim()
  .toLowerCase();

const LettersContext = createContext(null);

function safeLoad(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function LettersProvider({ children }) {
  const [letters, setLetters] = useState(() =>
    safeLoad(LETTERS_STORAGE_KEY, INITIAL_LETTERS)
  );
  const [subscribers, setSubscribers] = useState(() =>
    safeLoad(SUBSCRIBERS_STORAGE_KEY, INITIAL_SUBSCRIBERS)
  );
  const [categories, setCategories] = useState(() =>
    safeLoad(CATEGORIES_STORAGE_KEY, DEFAULT_CATEGORIES)
  );
  const [likedIds, setLikedIds] = useState(() =>
    safeLoad(LIKED_STORAGE_KEY, [])
  );
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === "1";
    } catch {
      return false;
    }
  });
  const [isAdminRevealed, setIsAdminRevealed] = useState(() => {
    try {
      return sessionStorage.getItem(ADMIN_REVEALED_KEY) === "1";
    } catch {
      return false;
    }
  });

  // Backend status: automatically switches on when Vercel API + env vars are live
  const [backendStatus, setBackendStatus] = useState({
    checked: false,
    apiAvailable: false,
    mongoConnected: false,
    cloudinaryConfigured: false,
    dbError: null,
  });

  const isDbConnected = backendStatus.mongoConnected;

  // Check API health & load live data from MongoDB on startup
  useEffect(() => {
    let cancelled = false;

    async function bootstrap() {
      try {
        const health = await api.health();
        if (cancelled) return;

        setBackendStatus({
          checked: true,
          apiAvailable: true,
          mongoConnected: Boolean(health.dbConnected ?? health.mongoConnected),
          cloudinaryConfigured: Boolean(health.cloudinaryConfigured),
          dbError: health.dbError || null,
        });

        if (health.dbConnected ?? health.mongoConnected) {
          const [lettersRes, categoriesRes] = await Promise.all([
            api.getLetters(isAdminLoggedIn).catch(() => null),
            api.getCategories().catch(() => null),
          ]);
          if (cancelled) return;

          if (lettersRes && Array.isArray(lettersRes.letters)) {
            const totalInDb =
              typeof lettersRes.totalCount === "number"
                ? lettersRes.totalCount
                : lettersRes.letters.length;
            // Don't wipe out locally visible letters if MongoDB is completely empty (unseeded)
            if (lettersRes.letters.length > 0 || totalInDb > 0) {
              setLetters(lettersRes.letters);
            }
          }
          if (
            categoriesRes &&
            Array.isArray(categoriesRes.categories) &&
            categoriesRes.categories.length > 0
          ) {
            setCategories(categoriesRes.categories);
          }
          if (isAdminLoggedIn) {
            const subRes = await api.getSubscribers().catch(() => null);
            if (!cancelled && subRes && Array.isArray(subRes.subscribers)) {
              setSubscribers(subRes.subscribers);
            }
          }
        }
      } catch {
        // Plain `vite dev` or offline mode — stay cleanly on localStorage fallback
        if (!cancelled) {
          setBackendStatus({
            checked: true,
            apiAvailable: false,
            mongoConnected: false,
            cloudinaryConfigured: false,
          });
        }
      }
    }

    bootstrap();
    return () => {
      cancelled = true;
    };
  }, [isAdminLoggedIn]);

  // Persist locally as offline cache / fallback mode (never overwrite cache with empty array from unseeded DB)
  useEffect(() => {
    if (isDbConnected && letters.length === 0) return;
    try {
      localStorage.setItem(LETTERS_STORAGE_KEY, JSON.stringify(letters));
    } catch (err) {
      console.warn("Could not persist letters to localStorage:", err);
    }
  }, [letters, isDbConnected]);

  useEffect(() => {
    try {
      localStorage.setItem(
        SUBSCRIBERS_STORAGE_KEY,
        JSON.stringify(subscribers)
      );
    } catch (err) {
      console.warn("Could not persist subscribers:", err);
    }
  }, [subscribers]);

  useEffect(() => {
    try {
      localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(categories));
    } catch (err) {
      console.warn("Could not persist categories:", err);
    }
  }, [categories]);

  useEffect(() => {
    try {
      localStorage.setItem(LIKED_STORAGE_KEY, JSON.stringify(likedIds));
    } catch (err) {
      console.warn("Could not persist likes:", err);
    }
  }, [likedIds]);

  const revealAdmin = () => {
    setIsAdminRevealed(true);
    try {
      sessionStorage.setItem(ADMIN_REVEALED_KEY, "1");
    } catch {
      // Ignore
    }
  };

  const loginAdmin = () => {
    setIsAdminLoggedIn(true);
    setIsAdminRevealed(true);
    try {
      sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
      sessionStorage.setItem(ADMIN_REVEALED_KEY, "1");
    } catch {
      // Ignore
    }
  };

  const verifyAdminPasscode = async (password) => {
    const trimmed = String(password || "").trim();
    if (!trimmed) {
      return { ok: false, error: "Please enter a passcode." };
    }

    if (backendStatus.apiAvailable) {
      try {
        await api.verifyAuth(trimmed);
        setStoredAdminPassword(trimmed);
        loginAdmin();
        return { ok: true };
      } catch (err) {
        return { ok: false, error: err.message || "Incorrect passcode." };
      }
    }

    // Fallback when running plain `vite dev` without /api server
    const fallbackPass = import.meta.env.VITE_ADMIN_PASSWORD || "shashi2026";
    if (trimmed === fallbackPass) {
      setStoredAdminPassword(trimmed);
      loginAdmin();
      return { ok: true };
    }
    return { ok: false, error: "Incorrect passcode. Try again." };
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    setIsAdminRevealed(false);
    setStoredAdminPassword("");
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
      sessionStorage.removeItem(ADMIN_REVEALED_KEY);
    } catch {
      // Ignore
    }
  };

  const uploadCoverImage = async (dataUrl) => {
    if (backendStatus.cloudinaryConfigured) {
      const res = await api.uploadImage(dataUrl);
      return {
        url: res.url,
        publicId: res.publicId || "",
        uploadedToCloud: true,
      };
    }
    return {
      url: dataUrl,
      publicId: "",
      uploadedToCloud: false,
    };
  };

  const addLetter = async (letterInput) => {
    if (isDbConnected) {
      const res = await api.createLetter(letterInput);
      const created = res.letter;
      setLetters((prev) => {
        const normalized = created.isFeatured
          ? prev.map((item) => ({ ...item, isFeatured: false }))
          : prev;
        return [created, ...normalized];
      });
      return created;
    }

    const id = `letter-${Date.now()}`;
    const baseSlug = slugify(letterInput.slug || letterInput.title) || id;
    const existingSlugs = new Set(letters.map((l) => l.slug));
    let finalSlug = baseSlug;
    let counter = 2;
    while (existingSlugs.has(finalSlug)) {
      finalSlug = `${baseSlug}-${counter++}`;
    }

    const newLetter = {
      id,
      slug: finalSlug,
      title: letterInput.title.trim(),
      subtitle: (letterInput.subtitle || "").trim(),
      excerpt:
        (letterInput.excerpt || letterInput.subtitle || "").trim() ||
        "Read the latest essay on engineering, design, and shipping.",
      category: letterInput.category || categories[0] || "Essays",
      author: (letterInput.author || "Shashikant Sharma").trim(),
      date: letterInput.date || new Date().toISOString().slice(0, 10),
      readTime:
        (letterInput.readTime || "").trim() ||
        estimateReadTime(letterInput.content),
      coverImage: letterInput.coverImage || "",
      coverPublicId: letterInput.coverPublicId || "",
      isFeatured: Boolean(letterInput.isFeatured),
      isPopular: Boolean(letterInput.isPopular),
      status: letterInput.status === "draft" ? "draft" : "published",
      likes: Number(letterInput.likes || 0),
      views: Number(letterInput.views || 0),
      comments: [],
      content: letterInput.content || "",
    };

    setLetters((prev) => {
      const normalized = newLetter.isFeatured
        ? prev.map((item) => ({ ...item, isFeatured: false }))
        : prev;
      return [newLetter, ...normalized];
    });
    return newLetter;
  };

  const updateLetter = async (id, updates) => {
    if (isDbConnected) {
      const res = await api.updateLetter(id, updates);
      const saved = res.letter;
      setLetters((prev) =>
        prev.map((item) => {
          if (item.id !== id) {
            return saved.isFeatured ? { ...item, isFeatured: false } : item;
          }
          return saved;
        })
      );
      return saved;
    }

    setLetters((prev) =>
      prev.map((item) => {
        if (item.id !== id) {
          return updates.isFeatured ? { ...item, isFeatured: false } : item;
        }
        return {
          ...item,
          ...updates,
          slug: updates.slug
            ? slugify(updates.slug)
            : updates.title && !item.slug
            ? slugify(updates.title)
            : item.slug,
          readTime:
            updates.readTime ||
            (updates.content ? estimateReadTime(updates.content) : item.readTime),
        };
      })
    );
    return null;
  };

  const deleteLetter = async (id) => {
    if (isDbConnected) {
      await api.deleteLetter(id);
    }
    setLetters((prev) => prev.filter((item) => item.id !== id));
    setLikedIds((prev) => prev.filter((lid) => lid !== id));
  };

  const setFeaturedLetter = async (id) => {
    if (isDbConnected) {
      await api.updateLetter(id, { isFeatured: true });
    }
    setLetters((prev) =>
      prev.map((item) => ({ ...item, isFeatured: item.id === id }))
    );
  };

  const togglePopular = async (id) => {
    const target = letters.find((l) => l.id === id);
    const nextVal = !target?.isPopular;
    if (isDbConnected) {
      await api.updateLetter(id, { isPopular: nextVal });
    }
    setLetters((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isPopular: nextVal } : item
      )
    );
  };

  const toggleStatus = async (id) => {
    const target = letters.find((l) => l.id === id);
    const nextStatus = target?.status === "published" ? "draft" : "published";
    if (isDbConnected) {
      await api.updateLetter(id, { status: nextStatus });
    }
    setLetters((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: nextStatus } : item
      )
    );
  };

  const toggleLike = async (id) => {
    const alreadyLiked = likedIds.includes(id);
    setLikedIds((prev) =>
      alreadyLiked ? prev.filter((lid) => lid !== id) : [...prev, id]
    );
    setLetters((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              likes: Math.max(0, (item.likes || 0) + (alreadyLiked ? -1 : 1)),
            }
          : item
      )
    );
    if (isDbConnected) {
      try {
        await api.engageLetter(id, { action: alreadyLiked ? "unlike" : "like" });
      } catch {
        // Keep optimistic UI update
      }
    }
  };

  const incrementView = async (id) => {
    setLetters((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, views: (item.views || 0) + 1 } : item
      )
    );
    if (isDbConnected) {
      try {
        await api.engageLetter(id, { action: "view" });
      } catch {
        // Non-critical
      }
    }
  };

  const addComment = async (letterId, author, text) => {
    if (isDbConnected) {
      const res = await api.engageLetter(letterId, {
        action: "comment",
        author,
        text,
      });
      if (res.letter) {
        setLetters((prev) =>
          prev.map((item) => (item.id === letterId ? res.letter : item))
        );
        return res.comment;
      }
    }

    const newComment = {
      id: `c-${Date.now()}`,
      author: (author || "Anonymous Reader").trim(),
      date: new Date().toISOString().slice(0, 10),
      text: text.trim(),
    };
    setLetters((prev) =>
      prev.map((item) =>
        item.id === letterId
          ? { ...item, comments: [...(item.comments || []), newComment] }
          : item
      )
    );
    return newComment;
  };

  const addSubscriber = async (email) => {
    const cleaned = String(email || "").trim().toLowerCase();
    if (!cleaned || !cleaned.includes("@")) {
      return { ok: false, message: "Please enter a valid email address." };
    }
    if (cleaned === ADMIN_TRIGGER_EMAIL) {
      revealAdmin();
      return {
        ok: true,
        adminRevealed: true,
        message: "Admin access revealed — click Admin to sign in.",
      };
    }

    if (isDbConnected) {
      try {
        const res = await api.subscribe(cleaned);
        if (res.subscriber && !res.already) {
          setSubscribers((prev) => [res.subscriber, ...prev]);
        }
        return res;
      } catch (err) {
        return {
          ok: false,
          message: err.message || "Could not subscribe right now.",
        };
      }
    }

    if (subscribers.some((s) => s.email.toLowerCase() === cleaned)) {
      return { ok: true, already: true, message: "You are already subscribed." };
    }
    const entry = {
      id: `sub-${Date.now()}`,
      email: cleaned,
      joinedAt: new Date().toISOString().slice(0, 10),
    };
    setSubscribers((prev) => [entry, ...prev]);
    return { ok: true, message: "Welcome aboard! You're subscribed to Letters." };
  };

  const removeSubscriber = async (id) => {
    if (isDbConnected) {
      await api.deleteSubscriber(id);
    }
    setSubscribers((prev) => prev.filter((s) => s.id !== id));
  };

  const addCategory = async (name) => {
    const cleaned = String(name || "").trim();
    if (!cleaned) return false;
    if (categories.some((c) => c.toLowerCase() === cleaned.toLowerCase())) {
      return false;
    }
    if (isDbConnected) {
      const res = await api.addCategory(cleaned);
      if (Array.isArray(res.categories)) {
        setCategories(res.categories);
      }
      return Boolean(res.ok);
    }
    setCategories((prev) => [...prev, cleaned]);
    return true;
  };

  const removeCategory = async (name) => {
    if (isDbConnected) {
      const res = await api.deleteCategory(name);
      if (Array.isArray(res.categories)) {
        setCategories(res.categories);
      }
      return;
    }
    setCategories((prev) => prev.filter((c) => c !== name));
  };

  const refreshLetters = async () => {
    if (!isDbConnected) return;
    try {
      const lettersRes = await api.getLetters(isAdminLoggedIn);
      if (lettersRes && Array.isArray(lettersRes.letters)) {
        const totalInDb =
          typeof lettersRes.totalCount === "number"
            ? lettersRes.totalCount
            : lettersRes.letters.length;
        if (lettersRes.letters.length > 0 || totalInDb > 0) {
          setLetters(lettersRes.letters);
        }
      }
    } catch {
      // Keep current state if refresh fails
    }
  };

  const seedDatabase = async () => {
    const res = await api.seedDatabase();
    if (Array.isArray(res.letters)) {
      setLetters(res.letters);
    }
    const subRes = await api.getSubscribers().catch(() => null);
    if (subRes && Array.isArray(subRes.subscribers)) {
      setSubscribers(subRes.subscribers);
    }
    return res;
  };

  const importLettersJson = (jsonArray) => {
    if (!Array.isArray(jsonArray)) return false;
    const valid = jsonArray.filter((x) => x && x.title);
    if (!valid.length) return false;
    setLetters(valid);
    return true;
  };

  const resetToDefaults = () => {
    setLetters(INITIAL_LETTERS);
    setSubscribers(INITIAL_SUBSCRIBERS);
    setCategories(DEFAULT_CATEGORIES);
    setLikedIds([]);
  };

  return (
    <LettersContext.Provider
      value={{
        letters,
        subscribers,
        categories,
        likedIds,
        backendStatus,
        isDbConnected,
        isAdminLoggedIn,
        isAdminRevealed,
        revealAdmin,
        loginAdmin,
        verifyAdminPasscode,
        logoutAdmin,
        uploadCoverImage,
        addLetter,
        updateLetter,
        deleteLetter,
        setFeaturedLetter,
        togglePopular,
        toggleStatus,
        toggleLike,
        incrementView,
        addComment,
        addSubscriber,
        removeSubscriber,
        addCategory,
        removeCategory,
        refreshLetters,
        seedDatabase,
        importLettersJson,
        resetToDefaults,
      }}
    >
      {children}
    </LettersContext.Provider>
  );
}

export function useLetters() {
  const ctx = useContext(LettersContext);
  if (!ctx) {
    throw new Error("useLetters must be used within a LettersProvider");
  }
  return ctx;
}
