"use client";

import { useEffect, useState } from "react";
import { MessageSquare, Phone } from "lucide-react";

const VAGARO_URL = "https://www.vagaro.com/viennaaesthetics";

/* Floating frosted-glass header. Gains a stronger blur and border once
   the page scrolls. Brand, call and text icons, Book Now button. */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? "border-b border-line bg-ivory/80 backdrop-blur-xl"
          : "border-b border-transparent bg-ivory/40 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:h-[72px] sm:gap-3 sm:px-6">
        <a
          href="#top"
          className="flex min-h-11 shrink-0 items-center gap-2"
          aria-label="Vienna Aesthetics, back to top"
        >
          <img
            src="/images/logo.png"
            alt="Vienna Aesthetics logo"
            className="h-10 w-10 shrink-0"
            width={40}
            height={40}
          />
          <span className="leading-none">
            <span className="block font-display text-[22px] font-semibold tracking-tight text-espresso">
              Vienna
            </span>
            <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-text">
              Aesthetics
            </span>
          </span>
        </a>

        <nav
          className="hidden items-center gap-7 text-[13px] font-medium tracking-wide text-ink/80 lg:flex"
          aria-label="Sections"
        >
          <a href="#treatments" className="transition-colors duration-200 hover:text-gold-text">
            Treatments
          </a>
          <a href="#danielle" className="transition-colors duration-200 hover:text-gold-text">
            Danielle
          </a>
          <a href="#reviews" className="transition-colors duration-200 hover:text-gold-text">
            Reviews
          </a>
          <a href="#visit" className="transition-colors duration-200 hover:text-gold-text">
            Visit
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href="tel:+17744171974"
            aria-label="Call Vienna Aesthetics"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/70 text-espresso transition-transform duration-200 active:scale-95"
          >
            <Phone className="h-[18px] w-[18px]" strokeWidth={1.8} />
          </a>
          <a
            href="sms:+17744171974"
            aria-label="Text Vienna Aesthetics"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/70 text-espresso transition-transform duration-200 active:scale-95"
          >
            <MessageSquare className="h-[18px] w-[18px]" strokeWidth={1.8} />
          </a>
          <a
            href={VAGARO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 items-center whitespace-nowrap rounded-full bg-espresso px-3.5 text-[13px] font-semibold tracking-wide text-ivory transition-transform duration-200 active:scale-95 sm:px-5 sm:text-sm"
          >
            <span className="sm:hidden">Book</span>
            <span className="hidden sm:inline">Book Now</span>
          </a>
        </div>
      </div>
    </header>
  );
}
