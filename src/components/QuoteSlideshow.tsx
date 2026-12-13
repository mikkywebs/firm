"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote as QuoteIcon } from "lucide-react";
import { quotes } from "@/lib/quotes";

const INTERVAL_MS = 7000;

export default function QuoteSlideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % quotes.length);
    }, INTERVAL_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused]);

  function goTo(i: number) {
    setIndex(((i % quotes.length) + quotes.length) % quotes.length);
  }

  const current = quotes[index];

  return (
    <div
      className="relative mx-auto max-w-3xl px-4 sm:px-14"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <QuoteIcon
        className="pointer-events-none absolute -top-4 left-1/2 h-10 w-10 -translate-x-1/2 text-gold/30"
        strokeWidth={1.5}
      />

      <div key={index} className="animate-fade-up min-h-[9rem] text-center sm:min-h-[7rem]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy">
          {current.theme}
        </p>
        <p className="font-display mt-4 text-balance text-xl leading-relaxed text-ink sm:text-2xl">
          &ldquo;{current.text}&rdquo;
        </p>
      </div>

      <button
        type="button"
        onClick={() => goTo(index - 1)}
        aria-label="Previous quote"
        className="absolute left-0 top-1/2 hidden -translate-y-1/2 rounded-full border border-gold/40 p-2 text-ink/50 transition hover:border-burgundy hover:text-burgundy sm:block"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => goTo(index + 1)}
        aria-label="Next quote"
        className="absolute right-0 top-1/2 hidden -translate-y-1/2 rounded-full border border-gold/40 p-2 text-ink/50 transition hover:border-burgundy hover:text-burgundy sm:block"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <p className="mt-6 text-center text-xs text-ink/40">
        {index + 1} / {quotes.length}
      </p>
    </div>
  );
}
