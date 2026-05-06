const STORAGE_ACCESS = "sb_access";
const STORAGE_REFRESH = "sb_refresh";
function getApiBase() {
  const fromEnv = import.meta.env.VITE_API_BASE;
  if (fromEnv !== void 0 && fromEnv !== "") {
    return fromEnv.replace(/\/$/, "");
  }
  if (import.meta.env.DEV) {
    return "";
  }
  return "http://127.0.0.1:8000";
}
function getAccessToken() {
  return localStorage.getItem(STORAGE_ACCESS);
}
function setTokens(access, refresh) {
  localStorage.setItem(STORAGE_ACCESS, access);
  localStorage.setItem(STORAGE_REFRESH, refresh);
}
function clearTokens() {
  localStorage.removeItem(STORAGE_ACCESS);
  localStorage.removeItem(STORAGE_REFRESH);
}
async function refreshAccessToken() {
  const refresh = localStorage.getItem(STORAGE_REFRESH);
  if (!refresh) return false;
  const base = getApiBase();
  const url = `${base}/api/auth/refresh/`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh })
  });
  if (!res.ok) {
    clearTokens();
    return false;
  }
  const data = await res.json();
  localStorage.setItem(STORAGE_ACCESS, data.access);
  return true;
}
function parseErrorDetail(text) {
  try {
    const j = JSON.parse(text);
    if (typeof j.detail === "string") return j.detail;
    if (Array.isArray(j.non_field_errors) && typeof j.non_field_errors[0] === "string") {
      return j.non_field_errors[0];
    }
    const firstKey = Object.keys(j)[0];
    const val = j[firstKey];
    if (Array.isArray(val) && typeof val[0] === "string") return `${firstKey}: ${val[0]}`;
    if (typeof val === "string") return `${firstKey}: ${val}`;
  } catch {
    return text || "\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u043F\u0440\u043E\u0441\u0430";
  }
  return text || "\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u043F\u0440\u043E\u0441\u0430";
}
async function apiFetch(path, init) {
  const base = getApiBase();
  const url = `${base}${path.startsWith("/") ? path : `/${path}`}`;
  const headers = new Headers(init?.headers);
  if (init?.body && !(init.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  const access = localStorage.getItem(STORAGE_ACCESS);
  if (access) headers.set("Authorization", `Bearer ${access}`);
  const doFetch = () => fetch(url, { ...init, headers });
  let res = await doFetch();
  if (res.status === 401 && localStorage.getItem(STORAGE_REFRESH)) {
    const ok = await refreshAccessToken();
    if (ok) {
      headers.set("Authorization", `Bearer ${localStorage.getItem(STORAGE_ACCESS)}`);
      res = await fetch(url, { ...init, headers });
    }
  }
  if (!res.ok) {
    const text = await res.text();
    throw new Error(parseErrorDetail(text));
  }
  if (res.status === 204) {
    return void 0;
  }
  const ct = res.headers.get("content-type");
  if (!ct || !ct.includes("application/json")) {
    return void 0;
  }
  return res.json();
}
export {
  apiFetch,
  clearTokens,
  getAccessToken,
  getApiBase,
  setTokens
};
