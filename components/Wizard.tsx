"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Calendar,
  CalendarDays,
  Check,
  Compass,
  Hourglass,
  MessageCircle,
  MessageSquare,
  Phone,
  RefreshCw,
  Sparkles,
  Sun,
  Waves,
  Zap,
} from "lucide-react";

const GOALS = [
  { id: "facial", label: "Custom Facial & Glow", icon: Sparkles },
  { id: "dermaplaning", label: "Dermaplaning & Skin Texture", icon: Sun },
  { id: "lymphatic", label: "Lymphatic Drainage", icon: Waves },
  { id: "laser", label: "Laser Hair Removal", icon: Zap },
  { id: "weight", label: "Weight Management / Body Sculpting", icon: Hourglass },
  { id: "unsure", label: "Not Sure (Need a Consultation)", icon: MessageCircle },
];

const EXPERIENCE = [
  { id: "first", label: "First Time", icon: Sparkles },
  { id: "occasional", label: "Occasional", icon: Calendar },
  { id: "regular", label: "Regular Maintenance", icon: RefreshCw },
];

const TIMELINES = [
  { id: "2weeks", label: "Within 2 Weeks", icon: Zap },
  { id: "month", label: "Next Month", icon: CalendarDays },
  { id: "exploring", label: "Just Exploring", icon: Compass },
];

const GOAL_LABELS: Record<string, string> = Object.fromEntries(
  GOALS.map((g) => [g.id, g.label]),
);
const EXP_LABELS: Record<string, string> = Object.fromEntries(
  EXPERIENCE.map((g) => [g.id, g.label]),
);
const TIME_LABELS: Record<string, string> = Object.fromEntries(
  TIMELINES.map((g) => [g.id, g.label]),
);

const STEP_TITLES = [
  "What are your primary skin & aesthetic goals?",
  "Have you received aesthetic treatments before?",
  "How can Danielle's team reach you?",
];

function OptionGrid({
  options,
  selected,
  onSelect,
  label,
}: {
  options: { id: string; label: string; icon: typeof Sun }[];
  selected: string | null;
  onSelect: (id: string) => void;
  label: string;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-text">
        {label}
      </legend>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {options.map((opt) => {
          const Icon = opt.icon;
          const active = selected === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(opt.id)}
              className={`flex min-h-12 items-center gap-3 rounded-2xl border px-4 text-left text-[15px] font-medium transition-[border-color,background-color,transform] duration-200 active:scale-[0.98] ${
                active
                  ? "border-gold-deep bg-blush text-espresso shadow-[0_8px_24px_-12px_rgba(197,160,89,0.55)]"
                  : "border-line bg-white/70 text-ink hover:border-gold-deep/60"
              }`}
            >
              <Icon
                className={`h-5 w-5 shrink-0 ${active ? "text-gold-text" : "text-muted"}`}
                strokeWidth={1.8}
              />
              {opt.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function Wizard() {
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState<string | null>(null);
  const [experience, setExperience] = useState<string | null>(null);
  const [timeline, setTimeline] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState<"Text" | "Call">("Text");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const reduce = useReducedMotion();

  const canContinue =
    step === 0 ? goal !== null : step === 1 ? experience !== null && timeline !== null : true;

  function next() {
    if (!canContinue) return;
    setStep((s) => Math.min(s + 1, 2));
  }

  function submit() {
    const digits = phone.replace(/\D/g, "");
    if (!name.trim()) {
      setError("Please add your name so we know who is booking.");
      return;
    }
    if (!phone.trim() && !email.trim()) {
      setError("Please add a phone number or an email address.");
      return;
    }
    if (phone.trim() && digits.length < 10) {
      setError("Please check the phone number, it looks too short.");
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please check the email address, it looks incomplete.");
      return;
    }
    setError("");
    setDone(true);
  }

  function reset() {
    setStep(0);
    setGoal(null);
    setExperience(null);
    setTimeline(null);
    setName("");
    setPhone("");
    setEmail("");
    setContact("Text");
    setError("");
    setDone(false);
  }

  const stepAnim = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, x: 24 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -24 },
      };

  if (done) {
    return (
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold text-espresso">
          <Check className="h-8 w-8" strokeWidth={2.2} />
        </div>
        <h3 className="mt-5 font-display text-3xl font-semibold text-espresso">
          Thank you, {name.trim().split(" ")[0]}.
        </h3>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-muted">
          Your consultation request has been sent. Danielle&apos;s team will text you within 24
          hours to confirm your private consultation.
        </p>
        <dl className="mx-auto mt-6 max-w-md space-y-2 rounded-2xl border border-line bg-white/70 p-4 text-left text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Goal</dt>
            <dd className="font-medium text-espresso">{goal ? GOAL_LABELS[goal] : ""}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Experience</dt>
            <dd className="font-medium text-espresso">
              {experience ? EXP_LABELS[experience] : ""}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Timeline</dt>
            <dd className="font-medium text-espresso">
              {timeline ? TIME_LABELS[timeline] : ""}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Preferred contact</dt>
            <dd className="font-medium text-espresso">{contact}</dd>
          </div>
        </dl>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:mx-auto sm:max-w-md">
          <a
            href="tel:+17744171974"
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-espresso text-sm font-semibold text-ivory transition-transform duration-200 active:scale-95"
          >
            <Phone className="h-4 w-4" strokeWidth={2} />
            Call Now
          </a>
          <a
            href="sms:+17744171974"
            className="flex h-12 items-center justify-center gap-2 rounded-full border border-gold-deep/50 bg-white/80 text-sm font-semibold text-espresso transition-transform duration-200 active:scale-95"
          >
            <MessageSquare className="h-4 w-4" strokeWidth={2} />
            Text Us
          </a>
        </div>
        <button
          type="button"
          onClick={reset}
          className="mt-5 min-h-11 px-4 text-sm font-medium text-gold-text underline-offset-4 transition-colors duration-200 hover:text-gold-dark hover:underline"
        >
          Start a new request
        </button>
      </motion.div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-text">
          Step {step + 1} of 3
        </p>
        <div className="flex gap-1.5" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                i === step ? "w-8 bg-gold" : i < step ? "w-1.5 bg-gold-deep/60" : "w-1.5 bg-line"
              }`}
            />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={stepAnim.initial}
          animate={stepAnim.animate}
          exit={stepAnim.exit}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3 className="font-display text-[26px] font-semibold leading-snug text-espresso sm:text-3xl">
            {STEP_TITLES[step]}
          </h3>

          <div className="mt-6 space-y-6">
            {step === 0 && (
              <OptionGrid
                label="Choose one"
                options={GOALS}
                selected={goal}
                onSelect={setGoal}
              />
            )}

            {step === 1 && (
              <>
                <OptionGrid
                  label="Your experience"
                  options={EXPERIENCE}
                  selected={experience}
                  onSelect={setExperience}
                />
                <OptionGrid
                  label="Preferred timeline"
                  options={TIMELINES}
                  selected={timeline}
                  onSelect={setTimeline}
                />
              </>
            )}

            {step === 2 && (
              <>
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="va-name"
                      className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-text"
                    >
                      Your name
                    </label>
                    <input
                      id="va-name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="h-13 w-full rounded-2xl border border-line bg-white/80 px-4 py-3.5 text-base text-espresso placeholder:text-muted-light focus:border-gold-deep focus:outline-none focus:ring-2 focus:ring-gold/40"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="va-phone"
                      className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-text"
                    >
                      Phone
                    </label>
                    <input
                      id="va-phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(774) 555-0100"
                      className="h-13 w-full rounded-2xl border border-line bg-white/80 px-4 py-3.5 text-base text-espresso placeholder:text-muted-light focus:border-gold-deep focus:outline-none focus:ring-2 focus:ring-gold/40"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="va-email"
                      className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-text"
                    >
                      Email
                    </label>
                    <input
                      id="va-email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="h-13 w-full rounded-2xl border border-line bg-white/80 px-4 py-3.5 text-base text-espresso placeholder:text-muted-light focus:border-gold-deep focus:outline-none focus:ring-2 focus:ring-gold/40"
                    />
                  </div>
                </div>

                <fieldset>
                  <legend className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-text">
                    Preferred contact
                  </legend>
                  <div className="grid grid-cols-2 gap-2.5">
                    {(["Text", "Call"] as const).map((mode) => {
                      const Icon = mode === "Text" ? MessageSquare : Phone;
                      const active = contact === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setContact(mode)}
                          className={`flex min-h-12 items-center justify-center gap-2 rounded-2xl border text-[15px] font-medium transition-[border-color,background-color,transform] duration-200 active:scale-[0.98] ${
                            active
                              ? "border-gold-deep bg-blush text-espresso"
                              : "border-line bg-white/70 text-ink hover:border-gold-deep/60"
                          }`}
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.8} />
                          {mode}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {error && (
                  <p role="alert" className="text-sm font-medium text-red-800">
                    {error}
                  </p>
                )}
              </>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(s - 1, 0))}
          disabled={step === 0}
          className="min-h-12 rounded-full px-5 text-sm font-semibold text-muted transition-colors duration-200 hover:text-espresso disabled:opacity-0"
        >
          Back
        </button>
        {step < 2 ? (
          <button
            type="button"
            onClick={next}
            disabled={!canContinue}
            className="h-12 rounded-full bg-espresso px-7 text-sm font-semibold text-ivory transition-[transform,opacity] duration-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Continue
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            className="h-12 rounded-full bg-espresso px-7 text-sm font-semibold text-ivory transition-transform duration-200 active:scale-95"
          >
            Send Request
          </button>
        )}
      </div>
    </div>
  );
}
