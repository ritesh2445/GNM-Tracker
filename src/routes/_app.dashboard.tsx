import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Mascot } from "@/components/Mascot";
import { useAppState, daysSince, levelFromXP, checkInToday } from "@/lib/store";
import { ROADMAP, HABITS, DIALOGUES } from "@/lib/roadmap";

export const Route = createFileRoute("/_app/dashboard")({
  component: Dashboard,
});

// Khushbu-themed daily motivational quotes
const KHUSHBU_QUOTES = [
  "Haryana ka Group D tumhara hai, Poojaa — mehnat ki khushbu baaki sab pe bhaari hai. ✦",
  "Ek sawaal sahi, ek kadam aage. Yahi toh khushbu hai asli koshish ki. 🌸",
  "Jo aaj padh liya, woh exam hall mein kaam aayega — yakeen rakhna apne aap par.",
  "Mushkil dino mein bhi uthna — yahi determination ki asli khushbu hai. ✦",
  "60 din, ek lakshya, ek Poojaa. Tum kar sakti ho. 💪",
  "Har galat jawab ek seekh hai. Khushbu tabhi banti hai jab rang ghisata hai. 🌼",
  "Aaj ka kaam aaj karo — kal ki Poojaa ko aasaan kar do aaj wali Poojaa. ✦",
];

function StatCard({ label, value, hint, gradient }: { label: string; value: string | number; hint?: string; gradient: string }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`relative overflow-hidden rounded-3xl p-5 shadow-soft ${gradient}`}
    >
      <div className="relative z-10">
        <div className="text-xs font-medium text-foreground/70">{label}</div>
        <div className="mt-1 font-display text-4xl">{value}</div>
        {hint && <div className="mt-1 text-xs text-foreground/60">{hint}</div>}
      </div>
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/40 blur-2xl" />
    </motion.div>
  );
}

function Dashboard() {
  const [s, update] = useAppState();
  useEffect(() => { checkInToday(); }, []);

  const days = daysSince(s.start_date);
  const level = levelFromXP(s.xp);
  const xpForNext = (level) ** 2 * 25;
  const xpFromPrev = (level - 1) ** 2 * 25;
  const xpPct = Math.round(((s.xp - xpFromPrev) / Math.max(1, xpForNext - xpFromPrev)) * 100);

  const completedDays = Object.values(s.weeks).filter((w) => w.completed).length;
  const dailyPct = Math.round((completedDays / 60) * 100);

  const today = new Date().toDateString();
  const todaysHabits = HABITS.filter((h) => s.habits[h.id]?.includes(today)).length;

  // Current day: min 1, max 60
  const currentDay = Math.min(60, Math.max(1, days + 1));
  const next = ROADMAP[currentDay - 1];

  // Rotating Khushbu quote based on day of week
  const quoteIdx = new Date().getDay() % KHUSHBU_QUOTES.length;
  const khushbuQuote = KHUSHBU_QUOTES[quoteIdx];

  // Mascot dialogue
  const dialogueIdx = days % DIALOGUES.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl">welcome back, Poojaa ✦</h1>
          <p className="text-sm text-foreground/70 mt-1">day {currentDay} of 60 — ek ek din, ek ek kadam. 🌸</p>
        </div>
        <Link to="/planner" className="rounded-full bg-gradient-to-r from-pink-300 to-violet-300 px-5 py-2.5 text-sm font-semibold text-white shadow-soft hover:scale-105 transition">
          open today's plan →
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Streak" value={`${s.streak} 🔥`} hint="keep showing up" gradient="bg-gradient-to-br from-pink-200/80 to-rose-200/80" />
        <StatCard label="Days studying" value={days + 1} hint="since day one ♡" gradient="bg-gradient-to-br from-violet-200/80 to-purple-200/80" />
        <StatCard label="XP" value={s.xp} hint={`lvl ${level} · ${Math.max(0, xpPct)}% to next`} gradient="bg-gradient-to-br from-sky-200/80 to-cyan-200/80" />
        <StatCard label="Days done" value={`${completedDays}/60`} hint={`${dailyPct}% of the journey`} gradient="bg-gradient-to-br from-amber-200/80 to-pink-200/80" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="glass-strong rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs uppercase tracking-wider text-foreground/60">{next?.phaseName || "Study Phase"} · day {currentDay}</div>
              <h2 className="font-display text-2xl mt-1">Day {currentDay} · {next?.title}</h2>
              <p className="text-sm text-foreground/70 mt-1">{next?.topic}</p>
            </div>
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-pink-200 to-violet-200 font-display text-2xl">
              {currentDay}
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {(["learn", "practice", "build"] as const).map((k, i) => {
              const labels = ["📖 Study", "📝 Practise", "🔁 Revise"];
              return (
                <div key={k} className="rounded-2xl bg-white/60 p-3">
                  <div className="text-xs font-semibold uppercase text-foreground/60">{labels[i]}</div>
                  <ul className="mt-1.5 space-y-1 text-sm">
                    {next?.[k]?.map((t) => <li key={t}>· {t}</li>)}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-5">
            <div className="flex items-center justify-between text-xs font-medium text-foreground/70">
              <span>journey progress</span>
              <span>{dailyPct}%</span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/60">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.max(2, dailyPct)}%` }}
                transition={{ duration: 1 }}
                className="h-full bg-gradient-to-r from-pink-400 via-violet-400 to-sky-400"
              />
            </div>
          </div>
        </div>

        <div className="glass-strong rounded-3xl p-6">
          <Mascot />
          <div className="mt-5 rounded-2xl bg-gradient-to-br from-pink-100/80 to-violet-100/80 p-4">
            <div className="text-xs uppercase tracking-wider text-foreground/60">habits today</div>
            <div className="mt-2 font-display text-3xl">{todaysHabits}/{HABITS.length}</div>
            <Link to="/habits" className="mt-2 inline-block text-xs font-semibold underline-offset-4 hover:underline">
              tap to tick today →
            </Link>
          </div>
        </div>
      </div>

      {/* Khushbu Daily Motivational Quote Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="liquid-glass rounded-3xl p-6 neon-glow-pink"
      >
        <div className="flex items-start gap-4">
          <div className="text-3xl shrink-0">🌸</div>
          <div>
            <div className="text-xs uppercase tracking-wider text-foreground/50 mb-2">aaj ki baat · Khushbu ✦</div>
            <p className="text-base font-medium leading-relaxed text-foreground/85 italic">"{khushbuQuote}"</p>
            <p className="mt-3 text-xs text-pink-500 font-semibold">— Khushbu ✦</p>
          </div>
        </div>
      </motion.div>

      {/* Exam & Subject Info */}
      <div className="liquid-glass rounded-3xl p-6">
        <h2 className="font-display text-2xl text-gradient mb-4">Exam Profile ✦</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <div className="rounded-2xl bg-white/70 p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-foreground/60">exam details</div>
              <p className="mt-1 text-sm font-medium">Haryana Group D — Advt. No. 1/2023</p>
              <p className="text-xs text-foreground/70 mt-0.5">Haryana Staff Selection Commission (HSSC)</p>
            </div>

            <div className="rounded-2xl bg-white/70 p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-foreground/60">subjects & weightage</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[
                  "General Awareness 15%",
                  "General Science 15%",
                  "Reasoning 10%",
                  "Quantitative Ability 15%",
                  "English 10%",
                  "Hindi 10%",
                  "Haryana GK 25%"
                ].map((sk) => (
                  <span key={sk} className="rounded-full bg-pink-100/80 px-2.5 py-0.5 text-xs font-medium text-foreground/80">{sk}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl bg-white/70 p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-foreground/60">target goal</div>
              <p className="mt-1 text-sm font-medium">Group D Government Job · Haryana State</p>
              <p className="text-xs text-foreground/70 mt-1">Complete all 60 study days → revise → clear mock tests → sit exam with confidence</p>
              <p className="text-xs text-pink-500 font-medium mt-1">Poojaa, yeh naukri tumhari hai. ✦</p>
            </div>

            <div className="rounded-2xl bg-white/70 p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-foreground/60">study resources</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {["Lucent's GK", "R.S. Aggarwal", "Arihant Reasoning", "Haryana Current Affairs", "HSSC Past Papers", "NCERT Sci (6-10)"].map((res) => (
                  <span key={res} className="rounded-full bg-violet-100/80 px-2.5 py-0.5 text-xs font-medium text-foreground/80">{res}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { to: "/roadmap", t: "60-Day Roadmap", e: "✦" },
          { to: "/mood", t: "Mood Journal", e: "☁" },
          { to: "/projects", t: "Mock Test Log", e: "✓" },
          { to: "/letters", t: "Letters for Poojaa", e: "✉" },
        ].map((q) => (
          <Link key={q.to} to={q.to} className="glass rounded-3xl p-5 hover:-translate-y-1 transition-transform">
            <div className="text-3xl">{q.e}</div>
            <div className="font-display text-lg mt-2">{q.t}</div>
            <div className="text-xs text-foreground/70 mt-1">open →</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
