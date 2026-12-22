"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";

const KEY = "auth"; // { token, user }, same key as the previous app so sessions carry over
const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

const getSnapshot = () => localStorage.getItem(KEY);
const getServerSnapshot = () => undefined; // unknown until we are in the browser

function login(token, user) {
  localStorage.setItem(KEY, JSON.stringify({ token, user }));
  listeners.forEach((l) => l());
}

// Full navigation, so a protected page cannot redirect to /auth mid-logout.
function logout(to = "/") {
  localStorage.removeItem(KEY);
  window.location.assign(to);
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const value = useMemo(() => {
    let auth = null;
    try {
      auth = raw ? JSON.parse(raw) : null;
    } catch {}
    return {
      ready: raw !== undefined,
      user: auth?.user ?? null,
      token: auth?.token ?? null,
      login,
      logout,
    };
  }, [raw]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
