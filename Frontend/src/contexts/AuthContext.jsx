import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { apiFetch, clearTokens, setTokens, getAccessToken } from "@/lib/api";
const AuthContext = createContext(null);
const STORAGE_USER = "sb_user";
function mapApiRole(roleName) {
  const r = (roleName || "").toLowerCase();
  if (r === "client") return "user";
  if (r === "master") return "master";
  if (r === "admin") return "admin";
  return "user";
}
function toAuthUser(payload) {
  const roleRaw = typeof payload.role === "object" && payload.role ? payload.role.role_name : String(payload.role || "");
  return {
    id: String(payload.id),
    name: payload.full_name || payload.username || "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C",
    email: payload.email || payload.username || "",
    role: mapApiRole(roleRaw)
  };
}
function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem(STORAGE_USER);
    if (!getAccessToken()) return null;
    try {
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [bootstrapping, setBootstrapping] = useState(!!getAccessToken());
  const persistUser = useCallback((u) => {
    setUser(u);
    if (u) localStorage.setItem(STORAGE_USER, JSON.stringify(u));
    else localStorage.removeItem(STORAGE_USER);
  }, []);
  useEffect(() => {
    if (!getAccessToken()) {
      setBootstrapping(false);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const profile = await apiFetch("/api/auth/profile/");
        if (!cancelled) persistUser(toAuthUser(profile));
      } catch {
        if (!cancelled) {
          clearTokens();
          persistUser(null);
        }
      } finally {
        if (!cancelled) setBootstrapping(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [persistUser]);
  const login = useCallback(
    async (email, password) => {
      const data = await apiFetch("/api/auth/login/", {
        method: "POST",
        body: JSON.stringify({ username: email.trim(), password })
      });
      setTokens(data.access, data.refresh);
      const u = toAuthUser({
        id: data.user.id,
        full_name: data.user.full_name,
        email: data.user.email,
        username: data.user.username,
        role: data.user.role
      });
      persistUser(u);
      addLog(`\u0412\u0445\u043E\u0434: ${u.name}`);
    },
    [persistUser]
  );
  const register = useCallback(
    async (name, email, password) => {
      await apiFetch("/api/auth/register/", {
        method: "POST",
        body: JSON.stringify({
          full_name: name.trim(),
          email: email.trim(),
          password
        })
      });
      await login(email.trim(), password);
      addLog(`\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F: ${name}`);
    },
    [login]
  );
  const logout = useCallback(() => {
    if (user) addLog(`\u0412\u044B\u0445\u043E\u0434: ${user.name}`);
    clearTokens();
    persistUser(null);
  }, [user, persistUser]);
  return <AuthContext.Provider value={{ user, bootstrapping, login, register, logout }}>
      {children}
    </AuthContext.Provider>;
}
function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
function addLog(action) {
  const logs = JSON.parse(localStorage.getItem("sb_logs") || "[]");
  logs.unshift({ action, timestamp: (/* @__PURE__ */ new Date()).toISOString() });
  if (logs.length > 100) logs.length = 100;
  localStorage.setItem("sb_logs", JSON.stringify(logs));
}
function getLogs() {
  return JSON.parse(localStorage.getItem("sb_logs") || "[]");
}
export {
  AuthProvider,
  addLog,
  getLogs,
  useAuth
};
