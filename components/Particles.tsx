"use client";

import { useMemo } from "react";

/* Subtle floating gold micro-particles: small glowing dots drifting
   upward on transform and opacity only. Pure CSS animation, no JS per
   frame. Hidden from assistive tech and disabled under reduced motion. */
type Dot = {
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
};

export default function Particles({ count = 14 }: { count?: number }) {
  const dots = useMemo<Dot[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: `${(i * 37 + 11) % 96}%`,
        top: `${8 + ((i * 53 + 23) % 80)}%`,
        size: 3 + ((i * 7) % 4),
        duration: `${8 + ((i * 3) % 6)}s`,
        delay: `${-((i * 1.7) % 9)}s`,
      })),
    [count],
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {dots.map((d, i) => (
        <span
          key={i}
          className="particle"
          style={{
            left: d.left,
            top: d.top,
            width: d.size,
            height: d.size,
            animationDuration: d.duration,
            animationDelay: d.delay,
          }}
        />
      ))}
    </div>
  );
}
