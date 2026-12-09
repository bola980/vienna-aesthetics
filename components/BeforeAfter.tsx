"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { ChevronsLeftRight } from "lucide-react";

/* Interactive results gallery. The visitor picks a treatment and the
   before/after slide swaps to that treatment, so she can preview what
   each treatment does. Radiant Skin Glow is the default. Each treatment uses
   its OWN licensed stock photo, both sides in full colour: the Before
   side is the natural photo, the After side the same photo with a
   radiant warm glow. No black-and-white or desaturated grading anywhere.
   The active tab carries a sage-green accent sampled from the Vienna
   logo flower (#697561). The footnote below states the preview is
   illustrative stock photography, not an actual client. Drag tracks the
   pointer 1:1 through a motion value (no React state per move). The top
   layer is clipped with clip-path inset driven by the same value, so the
   divider and the reveal never drift apart. touch-action pan-y keeps
   vertical page scrolling working over the slider on mobile. */
const TREATMENTS = [
  {
    id: "glow",
    label: "Radiant Skin Glow",
    image: "/images/glow.jpg",
    alt: "Radiant glowing skin against a warm beige background",
    caption: "Skin looks bright, fresh and healthy.",
  },
  {
    id: "dermaplaning",
    label: "Dermaplaning & Texture",
    image: "/images/smooth.jpg",
    alt: "Smooth radiant skin in a close portrait",
    caption: "Skin feels smooth and looks refined, with a soft, even texture.",
  },
  {
    id: "contouring",
    label: "Body Contouring",
    image: "/images/body-contouring.jpg",
    alt: "A fit woman in beige activewear standing tall with a hand on her waist",
    caption: "A toned, sculpted silhouette from lymphatic and body care.",
    position: "50% 30%",
  },
  {
    id: "laser",
    label: "Smooth Laser Skin",
    image: "/images/laser-smooth.jpg",
    alt: "Smooth, silky legs with soft skin after laser care",
    caption: "Clear, silky-smooth skin that stays that way.",
  },
];

const BEFORE_FILTER = "saturate(1) brightness(1)";
const AFTER_FILTER = "saturate(1.16) brightness(1.05) contrast(1.02)";

export default function BeforeAfter() {
  const [active, setActive] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const pos = useMotionValue(50);
  const [dragging, setDragging] = useState(false);
  const [ariaVal, setAriaVal] = useState(50);
  const dragRef = useRef(false);

  const clip = useMotionTemplate`inset(0 0 0 ${pos}%)`;
  const handleLeft = useTransform(pos, (v) => `${v}%`);
  const treatment = TREATMENTS[active];

  function select(index: number) {
    setActive(index);
    pos.set(50);
    setAriaVal(50);
    tabRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      inline: "nearest",
      block: "nearest",
    });
  }

  function onTabKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      select((active + 1) % TREATMENTS.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      select((active - 1 + TREATMENTS.length) % TREATMENTS.length);
    }
  }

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
        role="tablist"
        aria-label="Treatments to preview"
        onKeyDown={onTabKeyDown}
        className="grid grid-cols-2 gap-2 sm:flex sm:gap-2 sm:overflow-x-auto sm:pb-1 sm:[scrollbar-width:none] sm:[&::-webkit-scrollbar]:hidden"
      >
        {TREATMENTS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`results-tab-${t.id}`}
            aria-selected={i === active}
            aria-controls="results-slide"
            onClick={() => select(i)}
            className={
              i === active
                ? "min-h-[44px] w-full rounded-full bg-sage px-3 text-[13px] font-semibold text-ivory shadow-[0_10px_24px_-10px_rgba(105,117,97,0.7)] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-sage-deep focus:ring-offset-2 focus:ring-offset-ivory active:scale-95 sm:w-auto sm:shrink-0 sm:whitespace-nowrap sm:px-5 sm:text-sm"
                : "min-h-[44px] w-full rounded-full border border-line-gold/60 bg-white/70 px-3 text-[13px] font-medium text-espresso transition-colors duration-200 hover:border-sage focus:outline-none focus:ring-2 focus:ring-sage focus:ring-offset-2 focus:ring-offset-ivory active:scale-95 sm:w-auto sm:shrink-0 sm:whitespace-nowrap sm:px-5 sm:text-sm"
            }
          >
            {t.label}
          </button>
        ))}
      </div>

      <div
        id="results-slide"
        role="tabpanel"
        aria-labelledby={`results-tab-${treatment.id}`}
        className="mt-5"
      >
        <div
          ref={containerRef}
          role="group"
          aria-label={`${treatment.label} before and after comparison slider. Drag or use arrow keys to compare.`}
          className="relative aspect-[3/2] w-full touch-pan-y select-none overflow-hidden rounded-[28px] border border-line-gold/60 shadow-[0_30px_60px_-30px_rgba(29,22,22,0.45)]"
          style={{ touchAction: "pan-y" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={treatment.id}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <img
                src={treatment.image}
                alt={treatment.alt}
                className="absolute inset-0 h-full w-full object-cover"
                style={{ filter: BEFORE_FILTER, objectPosition: treatment.position ?? "50% 50%" }}
                draggable={false}
              />
              <motion.div
                className="absolute inset-0"
                style={{ clipPath: clip }}
                aria-hidden="true"
              >
                <img
                  src={treatment.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ filter: AFTER_FILTER, objectPosition: treatment.position ?? "50% 50%" }}
                  draggable={false}
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>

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

        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={treatment.id}
            className="mt-4 text-center text-[15px] leading-relaxed text-espresso"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {treatment.caption}
          </motion.p>
        </AnimatePresence>
      </div>

      <p className="mt-4 text-center text-[13px] leading-relaxed text-muted">
        Illustrative preview using stock photography. Not actual Vienna Aesthetics clients.
        Individual results vary.
      </p>
    </div>
  );
}
