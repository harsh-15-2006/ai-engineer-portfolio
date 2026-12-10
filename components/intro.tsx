"use client";

import { useEffect, useState } from "react";

/**
 * Cinematic opening, about 3 seconds: red light beams rise across the screen, a light sweep passes,
 * the "HA" monogram draws itself, then the camera flies through it into the home page.
 * - Shown once per browser tab session (sessionStorage), never for reduced-motion users.
 * - Pure CSS timing, so it also ends on its own without JavaScript.
 * - "Skip intro" button closes it straight away.
 */

// Fixed (not random) beam heights so server and browser render the same thing.
const BEAM_HEIGHTS = [0.35, 0.55, 0.42, 0.7, 0.5, 0.82, 0.62, 0.92, 1, 0.92, 0.62, 0.82, 0.5, 0.7, 0.42, 0.55, 0.35];

export function Intro() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    try {
      sessionStorage.setItem("introSeen", "1");
    } catch {}
    // After the hero has finished its own entrance, drop the intro delay so later visits to "/" animate at once.
    const t = setTimeout(() => {
      document.documentElement.dataset.intro = "seen";
      setGone(true);
    }, 5000);
    return () => clearTimeout(t);
  }, []);

  if (gone) return null;

  const skip = () => {
    document.documentElement.dataset.intro = "seen";
    setGone(true);
  };

  const mid = (BEAM_HEIGHTS.length - 1) / 2;

  return (
    <div className="intro" onAnimationEnd={(e) => e.target === e.currentTarget && setGone(true)}>
      <div className="intro-stage" aria-hidden>
        <div className="intro-beams">
          {BEAM_HEIGHTS.map((h, i) => (
            <span
              key={i}
              style={{ "--h": h, animationDelay: `${0.05 + Math.abs(i - mid) * 0.05}s` } as React.CSSProperties}
            />
          ))}
        </div>
        <div className="intro-sweep" />
        <div className="intro-logo">
          <svg className="intro-mark" viewBox="0 0 220 200" fill="none">
            {/* H: left stem, crossbar, right stem (shared with the A) */}
            <path d="M30 30 V170" pathLength={1} style={{ animationDelay: "0.3s" }} />
            <path d="M30 100 H105" pathLength={1} style={{ animationDelay: "0.55s" }} />
            <path d="M105 170 V30" pathLength={1} style={{ animationDelay: "0.45s" }} />
            {/* A: rises from the shared stem to an apex, then down, with its bar */}
            <path d="M105 30 L190 170" pathLength={1} style={{ animationDelay: "0.7s" }} />
            <path d="M105 125 H163" pathLength={1} style={{ animationDelay: "0.9s" }} />
          </svg>
          <span className="intro-name">HARSHINI A</span>
          <span className="intro-tag">A student engineer&apos;s story</span>
        </div>
      </div>
      <button type="button" onClick={skip} className="intro-skip">
        Skip intro
      </button>
    </div>
  );
}
