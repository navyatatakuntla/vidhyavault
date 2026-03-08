/**
 * VidhyaVault API Helper
 * All calls go to Netlify Functions at /.netlify/functions/*
 * In dev (npm run dev), Vite proxies /.netlify/functions → netlify dev server
 */

const BASE = "/.netlify/functions";

// ─── Token Storage ────────────────────────────────────────────────────────
const TokenStore = {
  getAccess:  ()           => localStorage.getItem("vv_access"),
  getRefresh: ()           => localStorage.getItem("vv_refresh"),
  set:        (a, r)       => { localStorage.setItem("vv_access", a); localStorage.setItem("vv_refresh", r); },
  clear:      ()           => { localStorage.removeItem("vv_access"); localStorage.removeItem("vv_refresh"); },
};

// ─── Base fetch with auth ─────────────────────────────────────────────────
async function apiFetch(path, options = {}) {
  const token = TokenStore.getAccess();
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };
  const res = await fetch(`${BASE}${path}`, { ...options, headers });
  if (res.status === 401) { TokenStore.clear(); window.location.reload(); }
  return res;
}

// ─── Auth API ─────────────────────────────────────────────────────────────
export const AuthAPI = {
  registerStudent: async (body) => {
    const res = await fetch(`${BASE}/auth-register`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...body, role: "student" }),
    });
    const data = await res.json();
    if (res.ok) { TokenStore.set(data.access, data.refresh); return { ok: true, user: data.user }; }
    return { ok: false, error: data.error || "Registration failed." };
  },
  registerFaculty: async (body) => {
    const res = await fetch(`${BASE}/auth-register`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...body, role: "faculty" }),
    });
    const data = await res.json();
    if (res.ok) { TokenStore.set(data.access, data.refresh); return { ok: true, user: data.user }; }
    return { ok: false, error: data.error || "Registration failed." };
  },
  login: async ({ email, password, role }) => {
    const res = await fetch(`${BASE}/auth-login`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, role }),
    });
    const data = await res.json();
    if (res.ok) { TokenStore.set(data.access, data.refresh); return { ok: true, user: data.user }; }
    return { ok: false, error: data.error || "Login failed." };
  },
  logout: () => { TokenStore.clear(); },
  isLoggedIn: () => !!TokenStore.getAccess(),
};

// ─── Documents API ────────────────────────────────────────────────────────
export const DocumentAPI = {
  list: async ({ q="", branch="", regulation="", semester="", docType="", subject="", sort="score" } = {}) => {
    const p = new URLSearchParams();
    if (q)          p.set("q",          q);
    if (branch)     p.set("branch",     branch);
    if (regulation) p.set("regulation", regulation);
    if (semester)   p.set("semester",   semester);
    if (docType)    p.set("doc_type",   docType);
    if (subject)    p.set("subject",    subject);
    if (sort)       p.set("sort",       sort);
    const res = await fetch(`${BASE}/documents?${p}`);
    const data = await res.json();
    return res.ok ? (data.results || data) : [];
  },
  upload: async (formData) => {
    const token = TokenStore.getAccess();
    const res = await fetch(`${BASE}/documents-upload`, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData,
    });
    const data = await res.json();
    return res.ok ? { ok: true, document: data.document } : { ok: false, error: data.error };
  },
  download: async (docId) => {
    const res = await apiFetch(`/documents-download?id=${docId}`, { method: "POST" });
    return res.json();
  },
  myUploads: async () => {
    const res = await apiFetch("/documents-my-uploads");
    const data = await res.json();
    return data.results || data;
  },
};

// ─── Bookmarks API ────────────────────────────────────────────────────────
export const BookmarkAPI = {
  list: async () => {
    const res = await apiFetch("/bookmarks");
    const data = await res.json();
    return data.results || data;
  },
  toggle: async (docId) => {
    const res = await apiFetch(`/bookmarks-toggle?id=${docId}`, { method: "POST" });
    return res.json();
  },
};

// ─── Feedback API ─────────────────────────────────────────────────────────
export const FeedbackAPI = {
  submit: async ({ rating, message }) => {
    const res = await apiFetch("/feedback", {
      method: "POST", body: JSON.stringify({ rating, message }),
    });
    const data = await res.json();
    return res.ok ? { ok: true } : { ok: false, error: data.error };
  },
};

// ─── Notifications API ────────────────────────────────────────────────────
export const NotificationAPI = {
  list: async () => { const res = await apiFetch("/notifications"); return res.json(); },
  readAll: async () => { await apiFetch("/notifications-read-all", { method: "PATCH" }); },
};

export default { Auth: AuthAPI, Documents: DocumentAPI, Bookmarks: BookmarkAPI, Feedback: FeedbackAPI, Notifications: NotificationAPI };
