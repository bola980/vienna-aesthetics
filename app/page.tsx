"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronDown,
  Clock,
  Flower2,
  MapPin,
  MessageSquare,
  Phone,
  Sparkles,
  Star,
  Waves,
  Zap,
} from "lucide-react";
import Header from "../components/Header";
import StickyBar from "../components/StickyBar";
import Reveal from "../components/Reveal";
import Particles from "../components/Particles";
import Wizard from "../components/Wizard";
import BeforeAfter from "../components/BeforeAfter";

const VAGARO_URL = "https://www.vagaro.com/viennaaesthetics";

function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="flex items-center gap-0.5 text-gold" aria-label="Rated 5.0 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className={className} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  );
}

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-text">
      {children}
    </p>
  );
}

const TREATMENTS = [
  {
    n: "01",
    icon: Sparkles,
    title: "Custom Facials & Dermaplaning",
    items: "Deep Cleansing, Dermaplaning, Glow Protocols",
    line: "Deep cleansing, gentle exfoliation, dermaplaning, and tailored glow protocols.",
    details:
      "A facial built around your skin, not a set menu. Deep cleansing, gentle exfoliation and dermaplaning, finished with a glow protocol matched to what your skin needs that day.",
    includes: ["Deep Cleansing", "Dermaplaning", "Gentle Exfoliation", "Tailored Glow Protocols"],
  },
  {
    n: "02",
    icon: Waves,
    title: "Brazilian Lymphatic Drainage",
    items: "Detox, Fluid Retention, Sculpting",
    line: "Detoxifying body treatments to reduce fluid retention, sculpt, and restore lightness.",
    details:
      "A gentle, rhythmic drainage treatment that helps the body release retained fluid and feel lighter. Many clients book it before events, after travel, or as part of a regular body care routine.",
    includes: ["Brazilian Lymphatic Drainage", "Fluid Retention Relief", "Body Sculpting", "Post-Travel Recovery"],
  },
  {
    n: "03",
    icon: Zap,
    title: "Laser Hair Removal",
    items: "Face, Body, All Skin Types",
    line: "Safe, comfortable, long-lasting hair reduction tailored to your skin type.",
    details:
      "Laser hair removal planned around your skin type and hair, so sessions stay comfortable and results last. Face and body, with a clear plan from the first visit.",
    includes: ["Face & Body", "All Skin Types", "Comfortable Sessions", "Long-Lasting Results"],
  },
  {
    n: "04",
    icon: Flower2,
    title: "Weight Management & Body Sculpting",
    items: "Slimming, Contouring, Personal Plans",
    line: "Personalized slimming and body contouring protocols built around your goals.",
    details:
      "A plan built around your goals and your body, combining slimming and contouring care with honest guidance on what to expect and when.",
    includes: ["Personalized Slimming Plans", "Body Contouring", "Lymphatic Support", "Ongoing Guidance"],
  },
];

const REVIEWS = [
  {
    quote:
      "My skin has never looked this good. Danielle plans every facial around my skin, and the glow lasts for weeks after.",
    name: "Sarah M.",
    town: "Holliston",
  },
  {
    quote:
      "Clean, calm, and so welcoming. Danielle explains every step of the lymphatic drainage and checks in the whole time. Highly recommend!",
    name: "Jessica R.",
    town: "Natick",
  },
  {
    quote:
      "The laser sessions were quick and comfortable, and Danielle never rushes anything. She listens first, then plans the treatment around you.",
    name: "Amanda K.",
    town: "Medway",
  },
];

export default function Page() {
  const [openCard, setOpenCard] = useState<number | null>(null);

  return (
    <div id="top" className="relative">
      <Header />
      <StickyBar />

      {/* 1. HERO */}
      <section className="relative overflow-hidden pt-28 sm:pt-32">
        <div className="gold-glow absolute inset-0" aria-hidden="true" />
        <Particles />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <p className="glass mx-auto inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-espresso sm:text-xs">
                <span className="dot-pulse h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                Vienna Aesthetics - Holliston, MA - 5.0 Stars Certified
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 font-display text-[44px] font-semibold leading-[1.05] text-espresso sm:text-6xl lg:text-[72px]">
                The Art of{" "}
                <em className="italic text-gold-text">Refined Natural</em>{" "}
                Aesthetics
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Personalized skincare, body care, and laser treatments curated by
                Danielle Almeida dos Santos. Custom facials, Brazilian lymphatic
                drainage, and body sculpting, all planned around you and your skin.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                <a
                  href={VAGARO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-espresso px-7 py-3.5 text-[15px] font-semibold text-ivory shadow-[0_18px_40px_-16px_rgba(29,22,22,0.6)] transition-transform duration-200 active:scale-95 sm:w-auto"
                >
                  <CalendarCheck className="h-5 w-5" strokeWidth={1.8} />
                  Book Online
                </a>
                <a
                  href="#consultation"
                  className="flex h-13 w-full items-center justify-center gap-2 rounded-full border border-gold-deep/60 bg-white/70 px-7 py-3.5 text-[15px] font-semibold text-espresso backdrop-blur-sm transition-transform duration-200 active:scale-95 sm:w-auto"
                >
                  Request Consultation
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="relative mx-auto mt-14 max-w-md sm:mt-16">
            <div className="overflow-hidden rounded-t-[220px] border border-line-gold/60 shadow-[0_40px_80px_-40px_rgba(29,22,22,0.5)]">
              <img
                src="/images/hero.jpg"
                alt="A client receiving a calm, precise facial treatment at a luxury spa"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="card-float glass absolute -bottom-7 left-1/2 w-[86%] max-w-[320px] -translate-x-1/2 rounded-3xl px-5 py-4 text-center">
              <p className="font-display text-3xl font-semibold leading-none text-espresso">
                5.0 Stars
              </p>
              <div className="mt-2 flex justify-center">
                <Stars />
              </div>
              <p className="mt-2 text-[13px] font-medium text-muted">
                83+ Verified Reviews - Top Rated in Holliston
              </p>
            </div>
          </Reveal>

          <div className="mt-16 flex justify-center pb-10 sm:mt-20" aria-hidden="true">
            <ChevronDown className="cue-fade h-5 w-5 text-gold-text" />
          </div>
        </div>
      </section>

      {/* 2. SIGNATURE TREATMENTS */}
      <section id="treatments" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>Signature Treatments</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-semibold text-espresso sm:text-5xl">
              Care shaped around you
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Four focused services, each planned around you. Every protocol is
              personal, every result kept natural.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5">
            {TREATMENTS.map((t, i) => {
              const Icon = t.icon;
              const open = openCard === i;
              return (
                <Reveal key={t.n} delay={i * 0.07}>
                  <article
                    role="button"
                    tabIndex={0}
                    aria-expanded={open}
                    aria-label={`${t.title}, tap to ${open ? "hide" : "view"} details`}
                    onClick={() => setOpenCard(open ? null : i)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setOpenCard(open ? null : i);
                      }
                    }}
                    className={`glass group h-full cursor-pointer rounded-[28px] p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-line-gold focus:outline-none focus:ring-2 focus:ring-gold sm:p-7 ${
                      open ? "border-line-gold shadow-[0_28px_60px_-24px_rgba(29,22,22,0.35)]" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line-gold/50 bg-blush text-gold-text">
                        <Icon className="h-6 w-6" strokeWidth={1.6} />
                      </span>
                      <span className="font-display text-2xl font-semibold text-gold-deep/50">
                        {t.n}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-[26px] font-semibold leading-tight text-espresso">
                      {t.title}
                    </h3>
                    <p className="mt-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-gold-text">
                      {t.items}
                    </p>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">{t.line}</p>

                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          key="details"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="gold-rule mt-5 opacity-70" aria-hidden="true" />
                          <p className="mt-5 text-[15px] leading-relaxed text-muted">
                            {t.details}
                          </p>
                          <ul className="mt-4 space-y-2">
                            {t.includes.map((inc) => (
                              <li key={inc} className="flex items-center gap-2.5 text-[15px] text-espresso">
                                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blush text-gold-text">
                                  <Check className="h-3 w-3" strokeWidth={3} />
                                </span>
                                {inc}
                              </li>
                            ))}
                          </ul>
                          <a
                            href={VAGARO_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-espresso px-5 text-sm font-semibold text-ivory transition-transform duration-200 active:scale-95"
                          >
                            Book this treatment
                            <ArrowRight className="h-4 w-4" strokeWidth={2} />
                          </a>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <span className="mt-5 flex min-h-11 items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-gold-text">
                      {open ? "Hide details" : "View details"}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                        strokeWidth={2.2}
                      />
                    </span>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-8">
            <div className="overflow-hidden rounded-[28px] border border-line-gold/50 shadow-[0_30px_60px_-30px_rgba(29,22,22,0.4)]">
              <img
                src="/images/facial.jpg"
                alt="Gloved hands applying a clinical facial cream during a treatment"
                className="aspect-[16/9] w-full object-cover object-[50%_30%] sm:aspect-[21/9]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. MEET DANIELLE */}
      <section id="danielle" className="scroll-mt-24 bg-blush/60 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative mx-auto w-full max-w-md">
            <div className="overflow-hidden rounded-t-[220px] border border-line-gold/60 shadow-[0_40px_80px_-40px_rgba(29,22,22,0.45)]">
              <img
                src="/images/treatment-room.jpg"
                alt="A bright, clean luxury treatment room with a facial bed and clinical lighting"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="glass absolute -bottom-5 right-4 flex h-20 w-20 items-center justify-center rounded-full sm:-right-5">
              <span className="font-display text-2xl font-semibold text-gold-text">DA</span>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <Eyebrow>Founder &amp; Clinical Director</Eyebrow>
              <h2 className="mt-3 font-display text-4xl font-semibold text-espresso sm:text-5xl">
                Meet Danielle
              </h2>
              <p className="mt-2 font-display text-2xl italic text-gold-text">
                Danielle Almeida dos Santos
              </p>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                Guided by Danielle Almeida dos Santos, Vienna Aesthetics pairs skilled,
                hands-on care with a warm, personal approach. Every face is unique,
                every protocol is planned around the person in the chair.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="mt-7 space-y-3.5">
                {[
                  "Licensed Esthetician in Massachusetts",
                  "Clean Clinical Standards",
                  "100% Customized Treatment Plans",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] font-medium text-ink">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-text">
                      <Check className="h-4 w-4" strokeWidth={2.4} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="#consultation"
                className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-espresso px-6 text-sm font-semibold text-ivory transition-transform duration-200 active:scale-95"
              >
                Request a consultation
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. CONSULTATION WIZARD */}
      <section id="consultation" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>Begin With A Conversation</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-semibold text-espresso sm:text-5xl">
              Request a Consultation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Three short steps. Tell us what you have in mind and Danielle&apos;s team
              will take it from there.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mx-auto mt-10 max-w-2xl">
            <div className="glass relative overflow-hidden rounded-[32px] p-6 sm:p-9">
              <div
                className="gold-glow-soft pointer-events-none absolute inset-0"
                aria-hidden="true"
              />
              <div className="relative">
                <Wizard />
              </div>
            </div>
          </Reveal>
          <Reveal className="mx-auto mt-6 max-w-2xl text-center">
            <p className="text-sm text-muted">
              Prefer to book directly?{" "}
              <a
                href={VAGARO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gold-text underline-offset-4 hover:underline"
              >
                Book online
              </a>
            </p>
          </Reveal>
        </div>
      </section>

      {/* 5. REVIEWS */}
      <section id="reviews" className="scroll-mt-24 bg-espresso py-20 text-ivory sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>Client Reviews</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-semibold text-ivory sm:text-5xl">
              5.0 Stars Rating on Vagaro &amp; Google (83+ Client Reviews)
            </h2>
            <div className="mt-5 flex items-center justify-center gap-3">
              <span className="font-display text-5xl font-semibold text-gold">5.0</span>
              <span className="text-left">
                <Stars className="h-5 w-5" />
                <span className="mt-1 block text-sm text-ivory/70">
                  83+ verified client reviews
                </span>
              </span>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:gap-5 lg:grid-cols-3">
            {REVIEWS.map((r, i) => (
              <Reveal key={r.name} delay={i * 0.08}>
                <figure className="glass-dark flex h-full flex-col rounded-[28px] p-6 sm:p-7">
                  <Stars />
                  <blockquote className="mt-4 flex-1 font-display text-[21px] font-medium leading-snug text-ivory">
                    &ldquo;{r.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 text-sm font-medium text-ivory/70">
                    {r.name}, {r.town}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BEFORE & AFTER */}
      <section id="results" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>Refined Results</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-semibold text-espresso sm:text-5xl">
              Subtle change, visible glow
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Tap a treatment to preview the difference. Drag the handle to compare before and
              after.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mx-auto mt-10 max-w-3xl">
            <BeforeAfter />
          </Reveal>
        </div>
      </section>

      {/* 7. LOCATION */}
      <div className="overflow-hidden">
        <img
          src="/images/stones.jpg"
          alt="Spa essentials on a wooden tray: Himalayan salt, white flowers, a candle and cucumber"
          className="h-56 w-full object-cover sm:h-72"
        />
      </div>
      <section id="visit" className="scroll-mt-24 bg-espresso py-20 text-ivory sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Eyebrow>Visit Vienna Aesthetics</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-semibold text-ivory sm:text-5xl">
              Holliston, in the heart of MetroWest
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ivory/70">
              Serving Holliston, Medway, Milford, Sherborn, Natick &amp; MetroWest Boston.
            </p>
            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={1.8} />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                    Address
                  </p>
                  <p className="mt-1 text-[15px] leading-relaxed">
                    360 Woodland St, Holliston, MA 01746
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={1.8} />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                    Call &amp; Text
                  </p>
                  <a href="tel:+17744171974" className="mt-1 block text-[15px] font-medium">
                    (774) 417-1974
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={1.8} />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                    Hours
                  </p>
                  <ul className="mt-2 space-y-1 text-[15px] leading-relaxed">
                    <li className="flex justify-between gap-4">
                      <span>Monday - Thursday</span>
                      <span className="font-medium">9:00 AM - 6:00 PM</span>
                    </li>
                    <li className="flex justify-between gap-4">
                      <span>Friday</span>
                      <span className="font-medium">9:00 AM - 7:00 PM</span>
                    </li>
                    <li className="flex justify-between gap-4">
                      <span>Saturday</span>
                      <span className="font-medium">9:00 AM - 4:00 PM</span>
                    </li>
                    <li className="flex justify-between gap-4">
                      <span>Sunday</span>
                      <span className="font-medium">Closed</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass-dark rounded-[32px] p-7 sm:p-9">
              <p className="font-display text-3xl font-semibold leading-snug text-ivory">
                Your consultation starts with one tap.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-ivory/70">
                Book a time that suits you online, or call and text the studio
                directly. Danielle&apos;s team replies within one business day.
              </p>
              <div className="mt-7 space-y-3">
                <a
                  href={VAGARO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-[15px] font-semibold text-espresso transition-transform duration-200 active:scale-95"
                >
                  <CalendarCheck className="h-5 w-5" strokeWidth={1.8} />
                  Book Online
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="tel:+17744171974"
                    className="flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 text-sm font-semibold text-ivory transition-transform duration-200 active:scale-95"
                  >
                    <Phone className="h-4 w-4" strokeWidth={2} />
                    Call Now
                  </a>
                  <a
                    href="sms:+17744171974"
                    className="flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 text-sm font-semibold text-ivory transition-transform duration-200 active:scale-95"
                  >
                    <MessageSquare className="h-4 w-4" strokeWidth={2} />
                    Text Us
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-[#150f0f] pb-28 pt-14 text-ivory md:pb-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <img
                  src="/images/logo.png"
                  alt="Vienna Aesthetics logo"
                  className="h-11 w-11 shrink-0"
                  width={44}
                  height={44}
                />
                <span>
                  <p className="font-display text-3xl font-semibold leading-none text-ivory">Vienna</p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
                    Aesthetics
                  </p>
                </span>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/60">
                Personalized skincare, body care, and laser treatments in
                Holliston, Massachusetts.
              </p>
            </div>
            <nav
              className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm text-ivory/75"
              aria-label="Footer"
            >
              <a href="#treatments" className="min-h-8 py-1 transition-colors hover:text-gold">
                Treatments
              </a>
              <a href="#danielle" className="min-h-8 py-1 transition-colors hover:text-gold">
                Danielle
              </a>
              <a href="#consultation" className="min-h-8 py-1 transition-colors hover:text-gold">
                Consultation
              </a>
              <a href="#reviews" className="min-h-8 py-1 transition-colors hover:text-gold">
                Reviews
              </a>
              <a href="#results" className="min-h-8 py-1 transition-colors hover:text-gold">
                Results
              </a>
              <a href="#visit" className="min-h-8 py-1 transition-colors hover:text-gold">
                Visit
              </a>
            </nav>
            <div className="text-sm text-ivory/75">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                Call &amp; Text
              </p>
              <a href="tel:+17744171974" className="mt-2 block min-h-8 py-1 text-base font-medium text-ivory">
                (774) 417-1974
              </a>
              <p className="mt-3 text-ivory/60">360 Woodland St, Holliston, MA 01746</p>
              <p className="mt-1 text-ivory/60">Mon - Thu 9:00 AM - 6:00 PM, Fri 9:00 AM - 7:00 PM, Sat 9:00 AM - 4:00 PM, Sun Closed</p>
            </div>
          </div>
          <div className="gold-rule mt-12 opacity-60" aria-hidden="true" />
          <div className="mt-6 flex flex-col gap-2 text-[13px] leading-relaxed text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
            <p>Vienna Aesthetics &copy; 2026. Holliston, Massachusetts. Web Preview built for Vienna Aesthetics.</p>
            <p>Photography: Pexels &amp; Unsplash (stock imagery).</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
