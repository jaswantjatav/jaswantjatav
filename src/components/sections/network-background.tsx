"use client";

import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Subtle network / distributed-systems inspired background.
 * Pure CSS + SVG — no heavy canvas libraries.
 */
export function NetworkBackground({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <div className="absolute inset-0 grid-fade opacity-40 dark:opacity-30" />
      <svg
        className={cn(
          "absolute inset-0 h-full w-full opacity-[0.35] dark:opacity-[0.45]",
          !reduceMotion && "animate-[pulse_12s_ease-in-out_infinite]"
        )}
        viewBox="0 0 1200 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke="currentColor" className="text-brand/50" strokeWidth="1">
          <path d="M120 180H320L420 280H620" />
          <path d="M420 280V460L560 540" />
          <path d="M620 280L780 180H980" />
          <path d="M780 180V360L920 460" />
          <path d="M320 180V80" />
          <path d="M560 540H820L980 460" />
          <path d="M220 460H420" />
        </g>
        {[
          [120, 180],
          [320, 180],
          [420, 280],
          [620, 280],
          [780, 180],
          [980, 180],
          [320, 80],
          [220, 460],
          [420, 460],
          [560, 540],
          [820, 540],
          [980, 460],
          [920, 460],
          [780, 360],
        ].map(([cx, cy], i) => (
          <circle
            key={`${cx}-${cy}-${i}`}
            cx={cx}
            cy={cy}
            r={i % 3 === 0 ? 4.5 : 3}
            className="fill-brand/70"
          />
        ))}
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
