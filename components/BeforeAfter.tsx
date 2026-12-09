"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { ChevronsLeftRight } from "lucide-react";

/* Interactive before and after slider. Drag tracks the pointer 1:1
   through a motion value (no React state per move). The top layer is
   clipped with clip-path inset driven by the same value, so the divider
   and the reveal never drift apart. touch-action pan-y keeps vertical
   page scrolling working over the slider on mobile. Both sides use the
   SAME photograph of one subject, both in full colour: the Before side
   is the natural photo, the After side a radiant warm glow, so the
   comparison reads as one coherent subject. No black-and-white or
   desaturated grading anywhere. The footnote below states the preview is
   illustrative stock photography, not an actual client. */
export default function BeforeAfter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pos = useMotionValue(50);
  const [dragging, setDragging] = useState(false);
  const [ariaVal, setAriaVal] = useState(50);
  const dragRef = useRef(false);

  const clip = useMotionTemplate`inset(0 0 0 ${pos}%)`;
  const handleLeft = useTransform(pos, (v) => `${v}%`);

  function updateFromClientX(clientX: number) {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    pos.set(Math.min(96, Math.max(4, pct)));
  }

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragRef.current = true;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragRef.current) return;
    updateFromClientX(e.clientX);
  }

  function endDrag() {
    dragRef.current = false;
    setDragging(false);
    setAriaVal(Math.round(pos.get()));
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      pos.set(Math.max(4, pos.get() - 5));
      setAriaVal(Math.round(pos.get()));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      pos.set(Math.min(96, pos.get() + 5));
      setAriaVal(Math.round(pos.get()));
    }
  }

  return (
    <div>
      <div
        ref={containerRef}
        role="group"
        aria-label="Before and after comparison slider. Drag or use arrow keys to compare."
        className="relative aspect-[3/2] w-full touch-pan-y select-none overflow-hidden rounded-[28px] border border-line-gold/60 shadow-[0_30px_60px_-30px_rgba(29,22,22,0.45)]"
        style={{ touchAction: "pan-y" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <img
          src="/images/after.jpg"
          alt="Skin before treatment, natural full colour"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ filter: "saturate(1) brightness(1)" }}
          draggable={false}
        />
        <motion.div
          className="absolute inset-0"
          style={{ clipPath: clip }}
          aria-hidden="true"
        >
          <img
            src="/images/after.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            style={{ filter: "saturate(1.16) brightness(1.05) contrast(1.02)" }}
            draggable={false}
          />
        </motion.div>

        <span className="absolute left-4 top-4 rounded-full bg-espresso/80 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory backdrop-blur-sm">
          Before
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-gold px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-espresso">
          After
        </span>

        <motion.div
          className="absolute top-0 bottom-0 w-px bg-white/90 shadow-[0_0_12px_rgba(255,255,255,0.9)]"
          style={{ left: handleLeft }}
          aria-hidden="true"
        />
        <motion.button
          type="button"
          role="slider"
          aria-label="Comparison position"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={ariaVal}
          aria-orientation="horizontal"
          onKeyDown={onKeyDown}
          className="absolute top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-gold-deep/40 bg-white/90 text-espresso shadow-[0_10px_30px_-8px_rgba(29,22,22,0.5)] backdrop-blur-sm transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-gold active:scale-95"
          style={{ left: handleLeft }}
          animate={dragging ? { scale: 1.08 } : { scale: 1 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <ChevronsLeftRight className="h-5 w-5" strokeWidth={2} />
        </motion.button>
      </div>

      <p className="mt-4 text-center text-[13px] leading-relaxed text-muted">
        Illustrative preview using stock photography. Not actual Vienna Aesthetics clients.
        Individual results vary.
      </p>
    </div>
  );
}
