"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { seasons } from "@/lib/portfolio-data";

/** "My journey": academic years shown as seasons, dated events as episodes. Season 3 (current year) opens first. */
export function JourneySection() {
  const [current, setCurrent] = useState(seasons[seasons.length - 1].season);
  const season = seasons.find((s) => s.season === current)!;

  return (
    <section id="journey" aria-labelledby="journey-title" className="bg-[#0B0B0B] py-16">
      <div className="px-4 sm:px-6 lg:px-10">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#FF4D57]">
          <span aria-hidden className="h-5 w-1.5 rounded-sm bg-[#E50914]" /> Episodes
        </p>
        <h2 id="journey-title" className="mt-2 text-4xl font-black uppercase text-white sm:text-5xl" style={{ fontFamily: "var(--font-space-grotesk)" }}>
          My journey
        </h2>
        <p className="mt-2 text-white/70">Each season is one year at college. Every episode is a dated event.</p>

        <div role="tablist" aria-label="Seasons" className="mt-6 flex flex-wrap gap-2">
          {seasons.map((s) => (
            <button
              key={s.season}
              role="tab"
              type="button"
              id={`season-tab-${s.season}`}
              aria-selected={s.season === current}
              aria-controls="season-panel"
              onClick={() => setCurrent(s.season)}
              className={`rounded-md px-4 py-2 text-sm font-semibold transition ${
                s.season === current ? "bg-white text-black" : "bg-white/10 text-white/80 hover:bg-white/20"
              }`}
            >
              Season {s.season}
              <span className={`ml-2 font-normal ${s.season === current ? "text-black/60" : "text-white/50"}`}>{s.years}</span>
            </button>
          ))}
        </div>

        <div id="season-panel" role="tabpanel" aria-labelledby={`season-tab-${current}`} className="mt-6">
          <p className="mb-4 text-sm text-white/60">
            Season {season.season} · {season.label} · {season.episodes.length} episodes
          </p>
          <AnimatePresence mode="wait">
            <motion.ol
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35 }}
              className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              {season.episodes.map((e, i) => {
                const body = (
                  <>
                    <div className="flex items-baseline gap-4">
                      <span className="text-5xl font-black text-white/15 transition group-hover:text-[#E50914]" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-mono text-xs text-[#FF4D57]">
                          S{String(season.season).padStart(2, "0")} · E{String(i + 1).padStart(2, "0")}
                        </p>
                        <h3 className="text-lg font-bold text-white">{e.title}</h3>
                        <p className="text-xs text-white/55">{e.date}</p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-white/75">{e.text}</p>
                    <span aria-hidden className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#E50914] transition-all duration-500 group-hover:w-full" />
                  </>
                );
                const cls = "group relative block h-full overflow-hidden rounded-md border border-white/10 bg-[#141414] p-5 transition hover:-translate-y-1 hover:border-white/25 hover:bg-[#1c1c1c]";
                return (
                  <li key={e.title}>
                    {e.href ? <a href={e.href} className={cls}>{body}</a> : <div className={cls}>{body}</div>}
                  </li>
                );
              })}
            </motion.ol>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
