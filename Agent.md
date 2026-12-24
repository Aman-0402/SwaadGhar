# The Family Table: agent rules, map and progress

The site was renamed from SwaadGhar. The repository and address keep the old name so existing links work.

Read this first, then open only the files your task touches.

## Rules

1. **Commit and push to `origin/main` after every change**, without waiting to be asked.
2. **No co-author.** No `Co-Authored-By` line or any other co-author or tool attribution in commits.
3. Add an entry to "Progress" below with every change, and keep "Still to do" current.
4. Keep `noindex` (the owner removed the on-page "Sample website" banner). No real business's name, prices or photos, no invented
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

## Pages

Separate HTML files, built by Vite (`build.rollupOptions.input` in `vite.config.ts`). Links between pages are normal links.

| URL | Page | Holds |
|---|---|---|
| `/` | Home | Hero with 3D object, photo strip, highlights, steps, closing band |
| `/menu/` | Main | Menu, cart and the order form |
| `/about/` | About | Story, photo, FAQ |
| `/contact/` | Contact | Hours, address, map link, WhatsApp |
| `/tables/` | Table QR cards | Printable cards, one per table (footer link) |

To add a page: copy a `<slug>/index.html`, set `data-page`, add it to `input` in `vite.config.ts`, add it to `NAV` and `App`.

## What the site has

- Printed-style menu card with a picture and a line for every dish, and an All / Veg / Non-veg filter
- Cart that builds a WhatsApp order
- Table booking form
- Ordering from the table: each table's QR code opens `menu/?table=N`; the guest shows the order to a waiter or sends it on WhatsApp. No backend
- Signature dishes with their pictures
- Phone action bar
- Photo hero, scroll animation, card tilt, photo strip, how-it-works steps, questions and closing photo band

## File map

| File | What it holds |
|---|---|
| `src/site.ts` | Name, phone, address, hours, menu, prices, "Website by" line. Start here to adapt it for a client. |
| `src/App.tsx` | All four pages (home, menu, about, contact) plus the shared header, footer and phone bar. `page` decides which one renders. |
| `src/nav.ts` | `page` (read from `data-page` on the html element) and `href()` for links that work under the base path |
| `index.html`, `menu/index.html`, `about/index.html`, `contact/index.html` | One real HTML file per page, each with its own title and `data-page`. All load the same script. |
| `src/logic.js` | cart lines and total, order and booking messages, WhatsApp link. Tested in `test/`. |
| `src/fx.tsx` | Scroll reveal, card tilt, smooth scroll (Lenis), headline words, photo strip, photo placeholder |
| `src/fx.css` | Shared animations and reduced-motion switch-off |
| `src/sections.tsx` | How-it-works steps, questions and closing band |
| `src/Feast.tsx` | Hero dishes: veg and non-veg filter, name card, order link. 3D table on wide screens, still pictures on phones |
| `src/feast3d.ts`, `src/wants3d.ts` | The turning table (Three.js), loaded on demand |
| `src/food.ts`, `src/dishes.ts` | 13 dishes built in code (8 on the table), and the picture for each menu item |
| `src/stills.ts` | Dev only: remakes `public/photos/dish-*.webp` after a change to `food.ts` |
| `src/MenuCard.tsx` | The printed-style menu card and the round dish picture (`DishPlate`) |
| `src/TableOrder.tsx` | Order from the table: Home section, table bar, waiter ticket, printable cards (`/tables/`) |
| `src/table.ts`, `src/Qr.tsx` | Table number from `?table=`, kept in the tab; QR codes drawn in the browser (`qrcode-generator`) |
| `src/Mark.tsx` | Veg and non-veg mark |
| `src/Loader.tsx`, `src/loader3d.ts` | Intro, once per visit |
| `src/Cloche.tsx` | Flat serving cover for the phone intro and hero |
| `src/steam.ts` | Rising steam wisps shared by table and intro |
| `src/cards.tsx` | Contact cards |
| `src/index.css` | Theme colours, fonts, buttons |
| `public/photos/` | hero, band, p1 to p4, s1 to s9 (webp). Grade new photos to match the rest |
| `PHOTOS.md` | Source and licence of every photo |
| `vite.config.ts` | Base path `/SwaadGhar/` and the Content Security Policy added at build |
| `.github/workflows/pages.yml` | Test, type check, build and deploy on every push |

## Commands

`npm run dev` (port 5183), `npm test`, `npm run check`, `npm run build`.

If a deploy fails with "Fetching artifact metadata failed", re-run it: `gh run rerun <run id>`.

## Progress

- 2026-12-22: `recover.ts` (a build plugin) adds `recover.js` to every page: if a script or stylesheet of the site 404s after a deploy (old cached HTML), the page reloads once by itself instead of staying blank.
- 2026-12-22: Retina and other high-density screens: the 3D canvases were drawn too big (zoomed and pushed to the bottom right, loading screen included). They now fit their boxes.
- 2026-12-21: Phone header. The row of page links that slid off the screen is gone. Below 768px one menu button opens a panel with every page, the opening hours, Call and WhatsApp (`src/PhoneMenu.tsx`, `src/menu.css`; page names, icons and hints are listed in `PhoneMenu.tsx`).
- 2026-12-20: order from the table by QR code, frontend only. `?table=1..40` switches the menu to table mode (no intro, order kept through reloads, "Show order to waiter" ticket, WhatsApp as the second way). `/tables/` prints six cards to an A4 sheet; the codes hold the address of the site they are printed from. Nothing reaches the kitchen by itself: that needs a waiter or WhatsApp.
- 2026-12-20: new menu card at the owner's request: ivory card with a gold frame, a heading per course, dotted price lines, a true picture of every dish (five more were modelled) and a matching order slip. Home signature cards use the same pictures. A dish's line of text is `note` in `src/site.ts`.
- 2026-12-20: hero is now a round family table with 8 hot dishes, 4 veg and 4 non-veg, with steam, bubbling gravy and sizzling sparks. Filter, drag or click to turn, "Add to order". The intro cover now lifts off a mutton handi. Phones show pictures of the same dishes and never load Three.js. Food made about 25% larger at the owner's request.
- 2026-12-20: renamed to The Family Table. Added "Moments at our table" on Home and more gallery photos; every photo is colour graded to one warm, candlelit look.
- 2026-12-20: new theme at the owner's request: fine family dining instead of home-style. Deep green, gold and ivory; Playfair Display headings and Mulish text; headline "Where family moments are served"; new hero, closing and About photos; porcelain hero bowl; intro is now a gold serving cover lifting from a candlelit plate (`src/Cloche.tsx` replaces the handi).
- 2026-12-20: full pass. 4-second intro once per visit: the lid comes off a steaming handi (replaced by the gold cover above) (`src/Loader.tsx`; 3D in `src/loader3d.ts` on wide screens, flat drawing on phones; `?intro` replays it). Hero bowl now holds paneer, cream and chillies with soft steam (`src/steam.ts`). Phones get a steaming handi in the hero. Menu has section chips and a photo per section. About gained a closing band. Contact is three cards with an open-now line and ready questions. Fixed the invisible second word strip and long-title wrapping; thin step borders; two gallery columns on phones that no longer jump while loading.
- 2026-12-18: added README.md (what the site is, live link, pages).
- First version of the demo: features above, tests, GitHub Pages deploy.
- Redesign to the shared demo-site rules: width up to 1550px, CC0 stock photos with animated placeholders, scroll reveal, card tilt, photo strip, smooth scrolling, sticky header, steps, questions, closing band, Content Security Policy.
- Three.js hero (first version, since replaced): a steaming curry bowl that turns slowly. Only for screens 760px and wider with WebGL and no reduced-motion setting; separate ~134 KB (gzip) file so phones never download it. `src/wants3d.ts` holds the check and must not import Three.js.
- "Website by" line now names the developer.
- No scroll progress line.

- Split into four real pages (Home, menu, About, Contact) with a shared header, footer and phone bar.

- Added eye-catching extras on Home (`src/flair.tsx`, `src/extras.tsx`, styles at the end of `src/fx.css`): cursor glow, magnetic buttons, click burst and card spotlight (mouse devices only, off with reduced motion), shine on buttons, a word marquee, count-up numbers worked out from the site's own data (no invented claims), and a "Cannot decide? Let us pick." meal picker (opens the menu with the meal already in the order).

- Design polish from the design-taste checklist: balanced headings, no scale-from-zero animations, no repeating stripe gradients, a quicker ease-out on scroll reveals, pressed and invalid-field states, and the counted numbers redone as a left-aligned strip in the text colour (they were accent-coloured and unreadable on pale pages for the yellow and lime themes).
- 2026-12-20: Polish: removed the glow that followed the cursor; shadows use `PCFShadowMap` (the soft type is gone from Three.js); outline words in the moving band are clean now (no stray lines inside letters).
- 2026-12-20: `PLACE.phone` in `src/site.ts` is now the owner's own number (their decision), so WhatsApp messages
  and the Call buttons reach them while this is a demo. Put the client's number there for a real business.

## Still to do

- Real business name, phone number, address and prices from the client (`src/site.ts`).
- The owner's own photos in place of the stock ones.
- Accessibility: checked 2026-12-20 with automated (axe) scans at 320 to 2560px. Not checked with a screen reader or on a real phone.
- Speed budget and uptime monitoring are not set up.

## Copyright header

Every source file starts with the copyright notice from LICENSE (`/*! ... */` in ts, tsx, js, mjs and css; an HTML comment in html). Put the same notice at the top of every new file and never remove it. Keep `LICENSE`, the README section and the package.json author and license fields.
