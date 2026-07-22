import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PROJECTS } from "@/lib/roadmap";
import { useAppState } from "@/lib/store";

export const Route = createFileRoute("/_app/projects")({
  component: MockTestLog,
});

function MockTestLog() {
  const [s, update] = useAppState();

  function setField(id: string, patch: Partial<{ progress: number; notes: string; deployed: boolean }>) {
    update((st) => {
      const prev = st.projects[id] ?? { progress: 0, notes: "", deployed: false };
      return { ...st, projects: { ...st.projects, [id]: { ...prev, ...patch } } };
    });
  }

  const totalCompleted = PROJECTS.filter((p) => s.projects[p.id]?.deployed).length;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-4xl">Mock Test Log 📝</h1>
        <p className="text-sm text-foreground/70 mt-1">
          {totalCompleted === 0
            ? "track your scores, notes and improvements across all 4 mock tests."
            : `${totalCompleted} of 4 mocks completed — Poojaa, you're crushing it! ✦`}
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-2">
        {PROJECTS.map((p, i) => {
          const ps = s.projects[p.id] ?? { progress: 0, notes: "", deployed: false };
          return (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className={`glass-strong overflow-hidden rounded-3xl p-5 bg-gradient-to-br ${p.gradient}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-widest opacity-70">mock test {i + 1}</div>
                  <h2 className="font-display text-xl mt-1">{p.title}</h2>
                </div>
                {ps.deployed && (
                  <span className="rounded-full bg-white/80 px-2 py-0.5 text-xs font-semibold">✓ completed</span>
                )}
              </div>
              <p className="mt-2 text-sm opacity-80 italic">{p.blurb}</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.stack.map((t) => (
                  <span key={t} className="rounded-full bg-white/70 px-2 py-0.5 text-xs font-medium">{t}</span>
                ))}
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between text-xs">
                  <span>score (out of 100%)</span>
                  <span className="font-semibold">{ps.progress}%</span>
                </div>
                <input
                  type="range" min={0} max={100} value={ps.progress}
                  onChange={(e) => setField(p.id, { progress: Number(e.target.value) })}
                  className="mt-1 w-full accent-pink-400"
                />
                <div className="mt-1 h-2 rounded-full bg-white/50 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-pink-400 to-violet-400 transition-all"
                    style={{ width: `${ps.progress}%` }}
                  />
                </div>
              </div>

              <textarea
                value={ps.notes}
                onChange={(e) => setField(p.id, { notes: e.target.value })}
                placeholder="notes: score, weak subjects, improvement areas, time taken..."
                className="mt-3 w-full resize-none rounded-xl bg-white/80 p-2.5 text-sm outline-none ring-pink-200 focus:ring-2 min-h-20"
              />

              <div className="mt-3 flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={ps.deployed}
                    onChange={(e) => setField(p.id, { deployed: e.target.checked })}
                    className="h-4 w-4 accent-pink-400"
                  />
                  mark as completed
                </label>
                <span className="text-xs opacity-70">
                  {ps.progress >= 80 ? "✦ excellent score! ♡" : ps.progress >= 60 ? "good progress — keep revising ♡" : "keep going, Poojaa ♡"}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Summary card */}
      <div className="glass-strong rounded-3xl p-6">
        <h2 className="font-display text-xl mb-4">Overall Progress ✦</h2>
        <div className="grid gap-3 sm:grid-cols-4">
          {PROJECTS.map((p, i) => {
            const ps = s.projects[p.id] ?? { progress: 0, notes: "", deployed: false };
            return (
              <div key={p.id} className={`rounded-2xl p-4 bg-gradient-to-br ${p.gradient}`}>
                <div className="text-xs opacity-70 uppercase tracking-wider">Mock {i + 1}</div>
                <div className="font-display text-3xl mt-1">{ps.progress}%</div>
                <div className="text-xs mt-1">{ps.deployed ? "✓ done" : "pending"}</div>
              </div>
            );
          })}
        </div>
        {totalCompleted === 4 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-4 rounded-2xl bg-gradient-to-r from-pink-100 to-violet-100 p-4 text-center"
          >
            <p className="font-display text-xl">Saare mock tests complete! ✦</p>
            <p className="text-sm text-foreground/70 mt-1">Poojaa, you're ready for the real exam. Go show them. 🌸</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
