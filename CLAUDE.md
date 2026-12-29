# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

Web development portfolio of Roni Paschoal, live at react.ronipaschoal.com.br (hosted on Vercel). It is the counterpart to ronipaschoal.com.br, the Flutter site (repo `site_2_0`) that presents the mobile work. Keep this one about the web and link there for mobile.

## Commands

```bash
nvm use              # Node 26, from .nvmrc
npm install
npm run dev          # http://localhost:3000 (English) and /br (Portuguese)
npm run lint         # must be clean
npm run typecheck    # must be clean
npm run build
npm run start        # serves the build; measure performance here, not in dev
```

There are no automated tests yet. CI (`.github/workflows/ci.yaml`) runs lint, type check and build on pull requests and on `main`. Vercel's GitHub integration deploys on its own, without waiting for CI: any branch pushed gets a preview, and **a push to `main` goes to production**. Work on a branch and open a pull request.

Before calling a visual change done, look at it in a browser at 320, 375, 820 and 1440 px, in both languages, scrolling the whole page, and once with reduced motion on.

TypeScript stays on 6.0 and ESLint on 9: `eslint-config-next` and its plugins don't accept TypeScript 7 or ESLint 10 yet. Check their peer dependencies before bumping either.

## Architecture

A static single page in two languages. No backend, no data fetching, no state library.

- **Routing**: English is `/` and Portuguese is `/br`. Each lives in its own route group with its own root layout (`src/app/(en)/`, `src/app/(br)/br/`), so `<html lang>` is right in the static HTML. There is no shared `src/app/layout.tsx`; anything both need goes in `fonts.ts`, `globals.css` or `src/content/metadata.ts`. A new page needs both versions, plus an entry in `src/app/sitemap.ts`.
- **Content**: all copy is in `src/content/pt.ts` and `en.ts`, typed by `Content` in `types.ts`, so a field missing from one language fails the type check. Change both together. Email, links and the site URL are in `profile.ts`. Components hold no copy.
- **Page**: `src/components/site.tsx` has every section, in order: `Hero`, `Work`, `Projects` (with the link to the mobile site), `About`, `Contact`. They are server components.
- **Client components**: only `parallax.tsx`, `header-bar.tsx` (fixed header, clear at the top and solid after scrolling), `menu.tsx` (phone navigation in a `<dialog>`) and `copy-email.tsx`. Keep it that way; the scenery must stay on the server.
- **Styling**: Tailwind CSS 4, configured in `src/app/globals.css`: colours and fonts in `@theme`, shared pieces as `@utility` (`wrap`, `section-title`, `text-link`, `scenery`, `sky-*`, `signature`). Styles are mobile first; `md:` is where the wide layout starts. The header height is repeated in `scroll-padding-top` on `html`; change both together.

## Parallax

`parallax.tsx` renders nothing. It finds layers by data attribute and moves them from one scroll listener, updating at most once per frame.

- `data-scene="start | center | end"` marks the reference element and says when its layers are at rest. It must not be moved itself, because its position is measured.
- `data-y` is the vertical speed: positive lags behind (far away), negative runs ahead (close). `data-x` slides in from the right and settles at the centre. `data-flow` runs an SVG dash along its path.
- `data-wide` limits a layer to 48rem and up. Use it on anything with text, so blocks don't drift into each other on phones.
- A layer belongs to its closest `data-scene` ancestor. Layers read the DOM once on mount, so elements added later are not picked up.
- A layer needs spare size in the direction it moves, or its edge shows. That is why the background layers are 150% tall and the project pictures are taller than their frame.
- With `prefers-reduced-motion`, everything goes back to its rest position. The page must read well in that state.

## Design

The page reinterprets the first portfolio (angular.ronipaschoal.com.br), a sunset behind barbed wire, with technology in place of the landscape. It goes from dusk (`Hero`) through the night (`Work`, `Projects`) to morning (`About`, `Contact`).

- `scenery.tsx` draws everything as inline SVG: `Racks` (servers as the horizon), `PixelDisc` (sun and moon), `CodeCloud`, `CodeWire` (the barbs are `<`, `/`, `>`, `{`, `}`), `Circuit`, `Signal` and `Network`.
- Shapes come from a seeded generator. Never use `Math.random()` there: the output has to be the same in every build. Change `seed` to get another shape.
- `Circuit` uses its seed as the SVG pattern id, so two on the page need different seeds.
- Merge repeated shapes into one `<path>` instead of one element each. The page HTML carries all of it, about 63 KB gzipped.
- The name in the hero is the signature, in Inkburrow, the handwritten face shared with the other sites. Use that font only there. Headings use Big Shoulders and text uses Instrument Sans.
- `GROUND` in `scenery.tsx` and `--color-ground` in `globals.css` are the same colour and must change together, or the hills stop blending into the section below.
- There is no light/dark theme: the scene sets its own light.
- Scenery is decorative: `aria-hidden` and no pointer events.

## Content rules

- Facts come from the Flutter site: `lib/pages/cv/cv_data.dart` is what is published, and `experiences.md` is the fuller record. Don't invent numbers, clients or technologies.
- `experiences.md` has entries marked as not public or under confidentiality. Leave them out of this site, its commits and its docs.
- Job dates follow `cv_data.dart`, even where `experiences.md` differs: that is intentional.
- Don't publish the phone number.
