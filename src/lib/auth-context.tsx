import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { bootstrapProfile, clearProfileCache } from "@/lib/store";

export type LocalUser = { id: string; email: string };

type AuthCtx = {
  user: User | LocalUser | null;
  loading: boolean;
  loginWithPassword: (password: string) => Promise<{ success: boolean; error?: string }>;
};

const MOCK_LOCAL_USER: LocalUser = { id: "personal-user", email: "poojaa@local" };

const AuthContext = createContext<AuthCtx>({
  user: null,
  loading: true,
  loginWithPassword: async () => ({ success: false }),
});

export function useAuthContext() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | LocalUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if personal local session is active
    const isLocalSession = typeof window !== "undefined" && localStorage.getItem("gnm_tracker_local_session") === "true";
    if (isLocalSession) {
      setUser(MOCK_LOCAL_USER);
      bootstrapProfile("personal-user");
      setLoading(false);
      return;
    }

    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    // Initial session check
    supabase.auth.getSession().then(async ({ data }) => {
      const u = data.session?.user ?? null;
      setUser(u);
      if (u) await bootstrapProfile(u.id);
      setLoading(false);
    }).catch((err) => {
      console.error("Failed to check Supabase session:", err);
      setLoading(false);
    });

    // Listen for auth changes
    const { data: sub } = supabase.auth.onAuthStateChange(async (_event, session) => {
      const u = session?.user ?? null;
      if (!u) {
        if (localStorage.getItem("gnm_tracker_local_session") !== "true") {
          clearProfileCache();
          setUser(null);
        }
      } else {
        await bootstrapProfile(u.id);
        setUser(u);
      }
      setLoading(false);
    });

    return () => sub.subscription.unsubscribe();
  }, []);

  async function loginWithPassword(password: string): Promise<{ success: boolean; error?: string }> {
    const normalizedInput = password.trim().toUpperCase();
    if (normalizedInput === "I AM SMART AF") {
      if (!isSupabaseConfigured) {
        if (typeof window !== "undefined") {
          localStorage.setItem("gnm_tracker_local_session", "true");
        }
        setUser(MOCK_LOCAL_USER);
        await bootstrapProfile("personal-user");
        return { success: true };
      }

      try {
        const email = "sakshamjiddewar16@gmail.com";
        const dbPassword = "Sexyboii0405";
        
        let { data, error } = await supabase.auth.signInWithPassword({ email, password: dbPassword });
        
        if (error && (error.message.includes("Invalid login credentials") || error.message.includes("Email not confirmed") || error.message.includes("User not found"))) {
          console.log("Universal account not found, attempting auto signup...");
          const signupRes = await supabase.auth.signUp({ email, password: dbPassword });
          
          if (signupRes.error) {
            console.warn("Supabase auto sign up unavailable, unlocking in personal local mode:", signupRes.error);
            if (typeof window !== "undefined") {
              localStorage.setItem("gnm_tracker_local_session", "true");
            }
            setUser(MOCK_LOCAL_USER);
            await bootstrapProfile("personal-user");
            return { success: true };
          }
          
          const retryRes = await supabase.auth.signInWithPassword({ email, password: dbPassword });
          data = retryRes.data;
          error = retryRes.error;
        }

        if (error || !data.session?.user) {
          console.warn("Supabase auth error, unlocking in personal local mode:", error);
          if (typeof window !== "undefined") {
            localStorage.setItem("gnm_tracker_local_session", "true");
          }
          setUser(MOCK_LOCAL_USER);
          await bootstrapProfile("personal-user");
          return { success: true };
        }

        return { success: true };
      } catch (err: any) {
        console.warn("Supabase auth exception, unlocking in personal local mode:", err);
        if (typeof window !== "undefined") {
          localStorage.setItem("gnm_tracker_local_session", "true");
        }
        setUser(MOCK_LOCAL_USER);
        await bootstrapProfile("personal-user");
        return { success: true };
      }
    }
    return { success: false, error: "Incorrect passkey" };
  }

  return (
    <AuthContext.Provider value={{ user, loading, loginWithPassword }}>
      {children}
    </AuthContext.Provider>
  );
}
