# Vienna Aesthetics

Ultra-luxury, mobile-first demo website for **Vienna Aesthetics** (360 Woodland St,
Holliston, MA 01746), built as a client preview for a B2B website sale.

- Live demo: deploy this repo to Vercel (see below)
- Stack: Next.js 16 + Tailwind CSS 4 + Framer Motion, static export
- Booking: Vagaro (https://www.vagaro.com/viennaaesthetics)
- Phone: (774) 417-1974 (tel:+17744171974, sms:+17744171974)

## Deploy to Vercel

New Vercel project from this repo, branch `main`. Set the **Framework Preset to
"Other"** (not Next.js) so Vercel runs `npm run build` and serves the static
export from `out` — the same pattern as ivans-collision and color-matters-painting.
The Next.js preset fails on static exports with `NEXT_NO_ROUTES_MANIFEST`.
`vercel.json` already pins the build command and output directory. No
environment variables are needed.

## Sections

1. Hero (badge, headline, dual CTAs, floating glass rating card)
2. Signature Treatments (4 glass cards)
3. Meet Danielle Almeida dos Santos (editorial block, no portrait photo)
4. 3-step Consultation & Skin Analysis wizard (client-side only)
5. Client reviews (3 supplied testimonials, verbatim)
6. Before & After drag slider (illustrative stock imagery)
7. Location & Contact (dark-gold section)
8. Footer

## Photography

All images are licensed stock from Pexels and Unsplash, self-hosted in
`public/images/`. They are stand-ins, not Vienna Aesthetics' own photos.

- `hero.jpg` — Pexels 3985329, Gustavo Fring (facial treatment)
- `facial.jpg` — Pexels 5069493, Anna Shvets (clinical facial cream)
- `interior.jpg` — Unsplash photo-1507652313519-d4e9174996dd (calm spa interior)
- `before.jpg` — Pexels 3764552, Andrea Piacquadio (facial mask treatment)
- `after.jpg` — Pexels 1204506, Valeria Boltneva (glowing skin portrait)
- `stones.jpg` — Pexels 6724414, RDNE Stock project (spa essentials still life)

## Notes for the real site

- No portrait photo of Danielle was supplied. The Meet Danielle section uses a
  spa interior image and a monogram seal instead of a stock photo of a random
  woman. Swap in her real portrait when the business supplies one.
- The before/after slider uses stock photography and is labelled illustrative.
  Swap in real client photos (with consent) when available.
- The consultation wizard is client-side only. Wire it to email or Vagaro when
  the business confirms where requests should go.
