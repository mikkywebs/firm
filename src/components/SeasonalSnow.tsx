"use client";

import { useEffect, useState } from "react";

const FLAKE_COUNT = 26;

type Flake = {
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
  gold: boolean;
};

/**
 * A quiet, wintry accent for the holiday season: a scattering of
 * slow-falling gold and ivory motes drifting down the page.
 * Purely decorative — fixed, pointer-events-none, and behind nothing
 * a visitor needs to click.
 */
function randomFlakes(): Flake[] {
  return Array.from({ length: FLAKE_COUNT }, () => ({
    left: Math.random() * 100,
    size: 3 + Math.random() * 4,
    duration: 14 + Math.random() * 12,
    delay: -(Math.random() * 20),
    drift: 20 + Math.random() * 40,
    opacity: 0.35 + Math.random() * 0.4,
    gold: Math.random() > 0.55,
  }));
}

export default function SeasonalSnow() {
  const [flakes, setFlakes] = useState<Flake[] | null>(null);

  useEffect(() => {
    // Random flake layout is generated once, client-side only, after mount —
    // this is an external-system-style effect (like reading sessionStorage),
    // not a render computation, so it belongs in an effect rather than in
    // render or useMemo.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- see comment above
    setFlakes(randomFlakes());
  }, []);

  if (!flakes) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
    >
      {flakes.map((f, i) => (
        <span
          key={i}
          className="seasonal-flake"
          style={
            {
              left: `${f.left}%`,
              width: `${f.size}px`,
              height: `${f.size}px`,
              opacity: f.opacity,
              background: f.gold ? "var(--color-gold-light)" : "var(--color-ivory)",
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              "--drift": `${f.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
