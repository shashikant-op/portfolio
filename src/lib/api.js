const ADMIN_TOKEN_KEY = "shashi_admin_token_v1";

export function getStoredAdminPassword() {
  try {
    return sessionStorage.getItem(ADMIN_TOKEN_KEY) || "";
  } catch {
    return "";
  }
}

export function setStoredAdminPassword(password) {
  try {
    if (password) {
      sessionStorage.setItem(ADMIN_TOKEN_KEY, password);
    } else {
      sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

async function request(path, options = {}) {
  const { admin = false, body, headers = {}, ...rest } = options;
  const finalHeaders = {
    "Content-Type": "application/json",
    ...headers,
  };

  if (admin) {
    const token = getStoredAdminPassword();
    if (token) {
      finalHeaders["x-admin-password"] = token;
    }
  }

  const res = await fetch(path, {
    ...rest,
    headers: finalHeaders,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const contentType = res.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await res.json()
    : null;

  if (!res.ok) {
    const err = new Error(data?.error || data?.message || `HTTP ${res.status}`);
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}

export const api = {
  health: () => request("/api/health"),

  verifyAuth: (password) =>
    request("/api/auth", { method: "POST", body: { password } }),

  getLetters: (asAdmin = false) =>
    request("/api/letters", { admin: asAdmin }),

  createLetter: (payload) =>
    request("/api/letters", { method: "POST", admin: true, body: payload }),

  updateLetter: (id, payload) =>
    request(`/api/letters/${encodeURIComponent(id)}`, {
      method: "PATCH",
      admin: true,
      body: payload,
    }),

  deleteLetter: (id) =>
    request(`/api/letters/${encodeURIComponent(id)}`, {
      method: "DELETE",
      admin: true,
    }),

  engageLetter: (id, payload) =>
    request(`/api/letters/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: payload,
    }),

  uploadImage: (dataUrl) =>
    request("/api/upload", {
      method: "POST",
      admin: true,
      body: { image: dataUrl },
    }),

  getSubscribers: () => request("/api/subscribers", { admin: true }),

  subscribe: (email) =>
    request("/api/subscribers", { method: "POST", body: { email } }),

  deleteSubscriber: (id) =>
    request(`/api/subscribers?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      admin: true,
    }),

  getCategories: () => request("/api/categories"),

  addCategory: (name) =>
    request("/api/categories", { method: "POST", admin: true, body: { name } }),

  deleteCategory: (name) =>
    request(`/api/categories?name=${encodeURIComponent(name)}`, {
      method: "DELETE",
      admin: true,
    }),

  seedDatabase: () =>
    request("/api/seed", { method: "POST", admin: true }),
};
