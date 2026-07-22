import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ROADMAP } from "@/lib/roadmap";
import { useAppState } from "@/lib/store";

export const Route = createFileRoute("/_app/roadmap")({
  component: Roadmap,
});

const PHASE_GROUPS = [
  // Study Phase — by subject
  {
    id: "ga",
    name: "General Awareness — Days 1–7",
    description: "Indian history, polity & constitution, art & culture, geography & neighbouring countries.",
    days: [1, 2, 3, 4, 5, 6, 7],
    gradient: "from-pink-200 to-rose-200",
    phase: 1,
  },
  {
    id: "science",
    name: "General Science — Days 8–14",
    description: "Physics, chemistry, biology — fundamentals through to full revision & quiz.",
    days: [8, 9, 10, 11, 12, 13, 14],
    gradient: "from-rose-200 to-orange-200",
    phase: 1,
  },
  {
    id: "reasoning",
    name: "Reasoning — Days 15–19",
    description: "Series, coding-decoding, direction, blood relation, analogy, classification, clock, figures.",
    days: [15, 16, 17, 18, 19],
    gradient: "from-orange-200 to-amber-200",
    phase: 1,
  },
  {
    id: "quant",
    name: "Quantitative Ability — Days 20–26",
    description: "Number system, LCM/HCF, percentage, interest, mensuration, time & work, trigonometry.",
    days: [20, 21, 22, 23, 24, 25, 26],
    gradient: "from-amber-200 to-yellow-200",
    phase: 1,
  },
  {
    id: "english",
    name: "English Language — Days 27–31",
    description: "Grammar, vocabulary, idioms, active/passive voice, narration, para-jumbles, tenses.",
    days: [27, 28, 29, 30, 31],
    gradient: "from-lime-200 to-green-200",
    phase: 1,
  },
  {
    id: "hindi",
    name: "Hindi Language — Days 32–36",
    description: "वर्ण, संज्ञा, सर्वनाम, क्रिया, काल, संधि, समास, मुहावरे, पर्यायवाची, विलोम and more.",
    days: [32, 33, 34, 35, 36],
    gradient: "from-teal-200 to-cyan-200",
    phase: 1,
  },
  {
    id: "haryana",
    name: "Haryana GK — Days 37–48",
    description: "History, geography, economy, civics, environment, art & culture, literature, current affairs.",
    days: [37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48],
    gradient: "from-cyan-200 to-violet-200",
    phase: 1,
  },
  // Revision Phase
  {
    id: "revision",
    name: "Revision Phase — Days 49–54",
    description: "Subject-wise revision of weak areas, full-syllabus flashcard review, previous year papers.",
    days: [49, 50, 51, 52, 53, 54],
    gradient: "from-violet-200 to-purple-200",
    phase: 2,
  },
  // Mock Test Phase
  {
    id: "mocks",
    name: "Mock Test Phase — Days 55–60",
    description: "4 full-length mock tests, sectional tests for weak subjects, final confidence building.",
    days: [55, 56, 57, 58, 59, 60],
    gradient: "from-purple-200 to-pink-200",
    phase: 3,
  },
];

const PHASE_LABELS = {
  1: "📖 Study Phase",
  2: "🔁 Revision Phase",
  3: "📝 Mock Test Phase",
} as const;

function Roadmap() {
  const [s] = useAppState();
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    ga: true, // Expand first group by default
  });

  const [expandedDay, setExpandedDay] = useState<number | null>(null);

  function toggleGroup(id: string) {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-4xl">60-Day Study Roadmap ✦</h1>
        <p className="text-foreground/70 mt-1">Haryana Group D · Advt. No. 1/2023 · sixty days, ek lakshya. 🌸</p>
      </header>

      <div className="space-y-6">
        {PHASE_GROUPS.map((g) => {
          const daysInGroup = ROADMAP.filter((d) => g.days.includes(d.week));
          const completedDays = daysInGroup.filter((d) => s.weeks[d.week]?.completed).length;
          const isOpen = !!openGroups[g.id];

          return (
            <section key={g.id} className="glass-strong rounded-3xl overflow-hidden transition-all duration-300">
              {/* Accordion Header */}
              <button
                onClick={() => toggleGroup(g.id)}
                className={`w-full text-left p-6 bg-gradient-to-r ${g.gradient} flex flex-wrap items-center justify-between gap-4 cursor-pointer focus:outline-none`}
              >
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-wider text-foreground/60 font-semibold">{PHASE_LABELS[g.phase as 1 | 2 | 3]}</div>
                  <h2 className="font-display text-2xl mt-0.5">{g.name}</h2>
                  <p className="text-sm opacity-80 mt-1 leading-relaxed">{g.description}</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="font-display text-2xl">{completedDays}/{daysInGroup.length}</div>
                    <div className="text-xs opacity-70">days done</div>
                  </div>
                  <span className="text-2xl transform transition-transform duration-300">
                    {isOpen ? "▲" : "▼"}
                  </span>
                </div>
              </button>

              {/* Accordion Content */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden bg-white/30 border-t border-black/5"
                  >
                    <div className="p-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      {daysInGroup.map((d, i) => {
                        const ds = s.weeks[d.week];
                        const completed = ds?.completed;
                        const isDayDetailOpen = expandedDay === d.week;

                        return (
                          <motion.div
                            key={d.week}
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: (i % 8) * 0.04 }}
                            className="relative flex flex-col h-full"
                          >
                            <div
                              className={`flex-1 rounded-2xl p-4 transition-all ${
                                completed
                                  ? "bg-gradient-to-br from-emerald-100/90 to-teal-100/90 ring-2 ring-emerald-200"
                                  : "glass hover:shadow-soft"
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-semibold uppercase tracking-wider text-foreground/60">
                                  day {d.week}
                                </span>
                                {completed && <span className="text-xs font-semibold text-emerald-700">✓ done ♡</span>}
                              </div>
                              <div className="font-display text-lg leading-tight mt-1.5">{d.title}</div>
                              <div className="text-xs text-foreground/70 mt-1 font-medium">{d.topic}</div>

                              {/* Task details collapse */}
                              <div className="mt-3 pt-2 border-t border-black/5 space-y-1">
                                <button
                                  onClick={(e) => {
                                    e.preventDefault();
                                    setExpandedDay(isDayDetailOpen ? null : d.week);
                                  }}
                                  className="text-[11px] font-semibold text-pink-500 hover:text-pink-600 focus:outline-none flex items-center gap-1 cursor-pointer"
                                >
                                  {isDayDetailOpen ? "hide task preview ▲" : "view task preview ▼"}
                                </button>

                                <AnimatePresence>
                                  {isDayDetailOpen && (
                                    <motion.div
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: "auto", opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      className="overflow-hidden pt-2 space-y-2 text-[11px] text-foreground/80"
                                    >
                                      <div>
                                        <span className="font-semibold text-foreground/50 uppercase text-[9px] block">📖 Study</span>
                                        <ul className="list-disc pl-3 mt-0.5 space-y-0.5">
                                          {d.learn.map((task, idx) => (
                                            <li key={idx}>{task}</li>
                                          ))}
                                        </ul>
                                      </div>
                                      {d.practice.length > 0 && (
                                        <div>
                                          <span className="font-semibold text-foreground/50 uppercase text-[9px] block">📝 Practise</span>
                                          <ul className="list-disc pl-3 mt-0.5 space-y-0.5">
                                            {d.practice.map((task, idx) => (
                                              <li key={idx}>{task}</li>
                                            ))}
                                          </ul>
                                        </div>
                                      )}
                                      {d.build.length > 0 && (
                                        <div>
                                          <span className="font-semibold text-foreground/50 uppercase text-[9px] block">🔁 Revise</span>
                                          <ul className="list-disc pl-3 mt-0.5 space-y-0.5">
                                            {d.build.map((task, idx) => (
                                              <li key={idx}>{task}</li>
                                            ))}
                                          </ul>
                                        </div>
                                      )}
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>

                              <Link
                                to="/planner"
                                search={{ week: d.week }}
                                className="mt-4 block text-center rounded-xl bg-white/70 hover:bg-white text-xs font-semibold py-1.5 shadow-soft transition"
                              >
                                open planner →
                              </Link>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>
          );
        })}
      </div>
    </div>
  );
}
