import React, { createContext, useContext, useEffect, useState } from "react";
import {
  DEFAULT_CATEGORIES,
  INITIAL_LETTERS,
  INITIAL_SUBSCRIBERS,
  estimateReadTime,
  slugify,
} from "../data/letters";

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

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    setIsAdminRevealed(false);
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
      sessionStorage.removeItem(ADMIN_REVEALED_KEY);
    } catch {
      // Ignore
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem(LETTERS_STORAGE_KEY, JSON.stringify(letters));
    } catch (err) {
      console.warn("Could not persist letters to localStorage:", err);
    }
  }, [letters]);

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

  const addLetter = (letterInput) => {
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

  const updateLetter = (id, updates) => {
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
  };

  const deleteLetter = (id) => {
    setLetters((prev) => prev.filter((item) => item.id !== id));
    setLikedIds((prev) => prev.filter((lid) => lid !== id));
  };

  const setFeaturedLetter = (id) => {
    setLetters((prev) =>
      prev.map((item) => ({ ...item, isFeatured: item.id === id }))
    );
  };

  const togglePopular = (id) => {
    setLetters((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isPopular: !item.isPopular } : item
      )
    );
  };

  const toggleStatus = (id) => {
    setLetters((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === "published" ? "draft" : "published",
            }
          : item
      )
    );
  };

  const toggleLike = (id) => {
    const alreadyLiked = likedIds.includes(id);
    setLikedIds((prev) =>
      alreadyLiked ? prev.filter((lid) => lid !== id) : [...prev, id]
    );
    setLetters((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, likes: Math.max(0, (item.likes || 0) + (alreadyLiked ? -1 : 1)) }
          : item
      )
    );
  };

  const incrementView = (id) => {
    setLetters((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, views: (item.views || 0) + 1 } : item
      )
    );
  };

  const addComment = (letterId, author, text) => {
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
  };

  const addSubscriber = (email) => {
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

  const removeSubscriber = (id) => {
    setSubscribers((prev) => prev.filter((s) => s.id !== id));
  };

  const addCategory = (name) => {
    const cleaned = String(name || "").trim();
    if (!cleaned) return false;
    if (categories.some((c) => c.toLowerCase() === cleaned.toLowerCase())) {
      return false;
    }
    setCategories((prev) => [...prev, cleaned]);
    return true;
  };

  const removeCategory = (name) => {
    setCategories((prev) => prev.filter((c) => c !== name));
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
        isAdminLoggedIn,
        isAdminRevealed,
        revealAdmin,
        loginAdmin,
        logoutAdmin,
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
