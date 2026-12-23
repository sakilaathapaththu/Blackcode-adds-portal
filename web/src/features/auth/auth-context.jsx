"use client";

import { createContext, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import http from "@/lib/http";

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

/** The role or details may have changed since sign-in, so ask the server. */
async function refreshSession() {
  const stored = localStorage.getItem(KEY);
  if (!stored) return;
  try {
    const { token } = JSON.parse(stored);
    const { data } = await http.get("/auth/me");
    // ignore the answer if the person signed out or switched account meanwhile
    if (localStorage.getItem(KEY) === stored) login(token, { ...data.user, id: data.user._id });
  } catch (error) {
    // only a rejected token ends the session, not a network problem
    if (error.response?.status === 401 && localStorage.getItem(KEY) === stored) logout("/auth");
  }
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    refreshSession();
  }, []);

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
