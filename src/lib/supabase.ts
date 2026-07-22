import { createClient } from "@supabase/supabase-js";

const envUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const envAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(
  envUrl &&
  envAnonKey &&
  !envUrl.includes("your-supabase-project-id") &&
  !envAnonKey.includes("your-supabase-anon-key")
);

const supabaseUrl = isSupabaseConfigured ? envUrl! : "https://placeholder.supabase.co";
const supabaseAnonKey = isSupabaseConfigured ? envAnonKey! : "placeholder-anon-key";

if (!isSupabaseConfigured) {
  console.warn("⚠️ VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY missing/unconfigured in .env.local. Running in local fallback mode.");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ── Types ────────────────────────────────────────────────────────────────────

export type WeekState = {
  done: Record<string, boolean>;
  reflection: string;
  mood: string;
  completed: boolean;
};

export type AppProfile = {
  id: string; // = auth user id
  start_date: string;
  xp: number;
  streak: number;
  last_check_in: string | null;
  weeks: Record<number, WeekState>;
  habits: Record<string, string[]>; // habitId -> ISO date strings
  mood_entries: { id: string; date: string; mood: string; note: string }[];
  milestones: Record<string, boolean>;
  unlocked_letters: number[];
  projects: Record<string, { progress: number; notes: string; deployed: boolean }>;
  settings: {
    theme: "dream" | "sunset" | "night";
    mascot: "bunny" | "ghost" | "star";
    sparkles: boolean;
  };
  contacts?: {
    github: string;
    linkedin: string;
    email: string;
    resume: string;
  };
  updated_at?: string;
};

export const defaultProfile = (userId: string): AppProfile => ({
  id: userId,
  start_date: new Date().toISOString(),
  xp: 0,
  streak: 0,
  last_check_in: null,
  weeks: {},
  habits: {},
  mood_entries: [],
  milestones: {},
  unlocked_letters: [0],
  projects: {},
  settings: { theme: "dream", mascot: "bunny", sparkles: true },
  contacts: {
    github: "https://github.com/poojaa",
    linkedin: "https://linkedin.com/in/poojaa",
    email: "poojaa@example.com",
    resume: "#"
  }
});

// ── Supabase Database Sync Helpers ──────────────────────────────────────────────

export async function fetchProfile(userId: string): Promise<AppProfile> {
  if (!isSupabaseConfigured) {
    return defaultProfile(userId);
  }
  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (error || !data) {
      const profile = defaultProfile(userId);
      await upsertProfile(profile);
      return profile;
    }
    return data as AppProfile;
  } catch (err) {
    console.error("fetchProfile error:", err);
    return defaultProfile(userId);
  }
}

export async function upsertProfile(profile: AppProfile): Promise<void> {
  if (!isSupabaseConfigured) return;
  try {
    const { error } = await supabase
      .from("profiles")
      .upsert({ ...profile, updated_at: new Date().toISOString() });
    if (error) console.error("upsertProfile error:", error);
  } catch (err) {
    console.error("upsertProfile error:", err);
  }
}
