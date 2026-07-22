import { useEffect, useState, useCallback, useRef } from "react";
import { supabase, isSupabaseConfigured, AppProfile, fetchProfile, upsertProfile, defaultProfile } from "./supabase";
import type { User } from "@supabase/supabase-js";

// Re-export types for compatibility
export type { WeekState, AppProfile as AppState } from "./supabase";

const LOCAL_STORAGE_KEY = "gnm_tracker_profile";

function loadLocalProfile(): AppProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error("Failed to load profile from localStorage:", e);
  }
  return null;
}

function saveLocalProfile(profile: AppProfile) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.error("Failed to save profile to localStorage:", e);
  }
}

// ── Auth helpers ──────────────────────────────────────────────────────────────

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setLoading(false);
    }).catch(() => setLoading(false));

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  return { user, loading };
}

export async function signInWithEmail(email: string, password: string) {
  return supabase.auth.signInWithPassword({ email, password });
}

export async function signUpWithEmail(email: string, password: string) {
  return supabase.auth.signUp({ email, password });
}

export async function signOut() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("gnm_tracker_local_session");
  }
  if (isSupabaseConfigured) {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.error("Error signing out from Supabase:", e);
    }
  }
  window.location.href = "/";
}

// ── Global store (synced with localStorage & Supabase) ─────────────────────────

let listeners: Array<(s: AppProfile) => void> = [];
let current: AppProfile | null = null;
let saveTimeout: ReturnType<typeof setTimeout> | null = null;

function getState(): AppProfile {
  if (!current) {
    current = loadLocalProfile() ?? defaultProfile("personal-user");
  }
  return current;
}

function notifyListeners(s: AppProfile) {
  listeners.forEach((l) => l(s));
}

function scheduleSave(profile: AppProfile) {
  saveLocalProfile(profile);
  if (isSupabaseConfigured) {
    if (saveTimeout) clearTimeout(saveTimeout);
    saveTimeout = setTimeout(() => {
      upsertProfile(profile);
    }, 800);
  }
}

function setState(updater: (s: AppProfile) => AppProfile) {
  const next = updater(getState());
  current = next;
  notifyListeners(next);
  scheduleSave(next);
}

// ── Hook ──────────────────────────────────────────────────────────────────────

export function useAppState() {
  const [s, setS] = useState<AppProfile>(() => getState());
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    const l = (n: AppProfile) => { if (mounted.current) setS(n); };
    listeners.push(l);
    setS(getState());
    return () => {
      mounted.current = false;
      listeners = listeners.filter((x) => x !== l);
    };
  }, []);

  const update = useCallback((u: (s: AppProfile) => AppProfile) => setState(u), []);
  return [s, update] as const;
}

// ── Bootstrap — loads profile from Supabase or localStorage ──────────────────

export async function bootstrapProfile(userId: string) {
  let profile: AppProfile | null = null;
  if (isSupabaseConfigured) {
    try {
      profile = await fetchProfile(userId);
    } catch (e) {
      console.error("bootstrapProfile fetch failure, using local backup:", e);
    }
  }
  if (!profile) {
    profile = loadLocalProfile() ?? defaultProfile(userId);
  }
  current = profile;
  saveLocalProfile(profile);
  notifyListeners(profile);
  return profile;
}

export function clearProfileCache() {
  current = null;
}

// ── Utilities ─────────────────────────────────────────────────────────────────

export function addXP(amount: number) {
  setState((s) => ({ ...s, xp: s.xp + amount }));
}

export function levelFromXP(xp: number) {
  return Math.floor(Math.sqrt(xp / 25)) + 1;
}

export function daysSince(iso: string) {
  const ms = Date.now() - new Date(iso).getTime();
  return Math.max(0, Math.floor(ms / 86400000));
}

export function checkInToday() {
  setState((s) => {
    const today = new Date().toDateString();
    if (s.last_check_in === today) return s;
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    const streak = s.last_check_in === yesterday ? s.streak + 1 : 1;
    return { ...s, last_check_in: today, streak, xp: s.xp + 5 };
  });
}
