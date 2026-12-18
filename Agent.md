# SwaadGhar: agent rules, map and progress

Read this first, then open only the files your task touches.

## Rules

1. **Commit and push to `origin/main` after every change**, without waiting to be asked.
2. **No co-author.** No `Co-Authored-By` line or any other co-author or tool attribution in commits.
3. Add an entry to "Progress" below with every change, and keep "Still to do" current.
4. Keep the "Sample website" banner and `noindex`. No real business's name, prices or photos, no invented
   reviews or ratings. No online payment.
5. This repository is public: no lead data, no secrets.
6. Respect `prefers-reduced-motion`. Keep the page free of sideways scroll from 320px to 2560px.
7. Content width is at most 1550px (`wrap` in `src/index.css`).

## Goal

A frontend-only sample website for restaurants, shown to owners in Bokaro Steel City to sell them a website.
English. No backend.

- Live: https://aman-0402.github.io/SwaadGhar/
- Code: https://github.com/Aman-0402/SwaadGhar
- Stack: React 19, TypeScript, Vite 8, Tailwind CSS 4, lucide-react, Lenis (smooth scroll), Three.js (hero only).

## What the site has

- Menu with veg and non-veg marks and a veg-only switch
- Cart that builds a WhatsApp order
- Table booking form
- House favourites with photos
- Phone action bar
- Photo hero, scroll animation, card tilt, photo strip, how-it-works steps, questions and closing photo band

## File map

| File | What it holds |
|---|---|
| `src/site.ts` | Name, phone, address, hours, menu, prices, "Website by" line. Start here to adapt it for a client. |
| `src/App.tsx` | Page layout and sections |
| `src/logic.js` | cart lines and total, order and booking messages, WhatsApp link. Tested in `test/`. |
| `src/fx.tsx` | Scroll reveal, card tilt, smooth scroll (Lenis), headline words, photo strip, photo placeholder |
| `src/fx.css` | Shared animations and reduced-motion switch-off |
| `src/sections.tsx` | How-it-works steps, questions and closing band |
| `src/Hero3D.tsx`, `src/wants3d.ts` | 3D object in the hero, loaded on demand |
| `src/index.css` | Theme colours, fonts, buttons |
| `public/photos/` | hero, band, p1 to p4, s1 to s6 (webp) |
| `PHOTOS.md` | Source and licence of every photo |
| `vite.config.ts` | Base path `/SwaadGhar/` and the Content Security Policy added at build |
| `.github/workflows/pages.yml` | Test, type check, build and deploy on every push |

## Commands

`npm run dev` (port 5183), `npm test`, `npm run check`, `npm run build`.

If a deploy fails with "Fetching artifact metadata failed", re-run it: `gh run rerun <run id>`.

## Progress

- First version of the demo: features above, tests, GitHub Pages deploy.
- Redesign to the shared demo-site rules: width up to 1550px, CC0 stock photos with animated placeholders, scroll reveal, card tilt, photo strip, smooth scrolling, sticky header, steps, questions, closing band, Content Security Policy.
- Three.js hero (`src/Hero3D.tsx`): a steaming curry bowl that turns slowly. Only for screens 760px and wider with WebGL and no reduced-motion setting; separate ~134 KB (gzip) file so phones never download it. `src/wants3d.ts` holds the check and must not import Three.js.
- "Website by" line now names the developer.
- No scroll progress line.

## Still to do

- Real business name, phone number, address and prices from the client (`src/site.ts`).
- The owner's own photos in place of the stock ones.
- Accessibility audit, speed budget and uptime monitoring have not been done.
