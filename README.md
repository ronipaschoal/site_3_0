# Roni Paschoal — Web Portfolio

Web development portfolio built with Next.js and React, live at [react.ronipaschoal.com.br](https://react.ronipaschoal.com.br/) — presenting web experience, live projects, a bio and contact info, in a scroll-driven scene with parallax from the first section to the last.

It is the web counterpart to [ronipaschoal.com.br](https://ronipaschoal.com.br/), my mobile portfolio, built with Flutter ([source](https://github.com/ronipaschoal/site_2_0)).

## 💻 About the project

The site is a single page, available in English (`/`) and Portuguese (`/br`).

My first portfolio, in AngularJS, was a photo of a sunset behind barbed wire. This one retells it with technology: the horizon is made of servers, the sun of pixels, the clouds of lines of code, and the barbs on the wire are `<`, `/`, `>`, `{` and `}`. The page goes from dusk to morning as you scroll.

Currently, the project includes:

- **Hero** — sunset over the servers, with the name as a handwritten signature that writes itself and then sinks behind the horizon
- **Experience** — a circuit board at night; on larger screens each job has a trace, and scrolling pushes a signal along it
- **Projects** — sites you can open, floating at different depths over a network of connected nodes
- **About** — daybreak, with bio, skills and education
- **Contact** — morning, with the email address, a copy button and the code wire in the foreground
- **Navigation** — a header that stays at the top while scrolling, with a full-screen menu on phones and inline links on larger screens
- **SEO** — static HTML in both languages, canonical and `hreflang` links, Open Graph tags and a sitemap

## 🖼️ Screenshots

TODO: add screenshots of the hero, experience, projects and contact sections (phone and desktop).

## 🏗️ Architecture

This is a static content site with no backend, so there is no data layer and no state library. Next.js renders both languages to static HTML at build time.

Some principles applied here:

- **Server first** — sections and scenery are server components. Only four small pieces run in the browser: the parallax engine, the header bar, the phone menu and the copy button.
- **Content apart from layout** — all copy lives in one typed file per language. A field missing from one of them fails the type check.
- **One root layout per language** — each language has its own route group, so the static HTML already has the right `lang`.
- **Mobile first** — base styles target phones, and larger screens add to them.

### Parallax

A single client component moves every layer from one scroll listener. Elements describe their own movement with data attributes:

```tsx
<section data-scene="center">
  <Circuit seed={41} buses={9} color="#1a3341" y={0.2} />
  <h2 data-x={0.12}>…</h2>
</section>
```

- `data-scene` — the reference for the layers inside it, and when they are at rest (`start`, `center` or `end`)
- `data-y` — vertical speed: positive looks far away, negative looks close (scenery components take it as `y`)
- `data-x` — slides in from the right and settles
- `data-flow` — runs a signal along an SVG path
- `data-wide` — moves only on larger screens

### Scenery

Servers, pixels, clouds, circuits and network are inline SVG, generated on the server from fixed seeds, so every build and both languages get the same picture.

## 📂 Project structure

```
src/
├── app/                          # 🧭 Routes and global styles
│   ├── (en)/                     # English ("/"): root layout and page
│   ├── (br)/br/                  # Portuguese ("/br"): root layout and page
│   ├── fonts.ts                  # Headings, text and signature fonts
│   ├── globals.css               # Tailwind theme, skies and shared utilities
│   ├── icon.png                  # Favicon
│   └── sitemap.ts                # Sitemap with both languages
│
├── components/                   # 🧩 Page and scenery
│   ├── site.tsx                  # Every section of the page
│   ├── scenery.tsx               # Servers, sun, clouds, wire, circuit, network
│   ├── parallax.tsx              # Moves the layers on scroll (client)
│   ├── header-bar.tsx            # Fixed header, solid after scrolling (client)
│   ├── menu.tsx                  # Phone navigation (client)
│   └── copy-email.tsx            # Copy button (client)
│
└── content/                      # 🌐 Copy and data
    ├── types.ts                  # Shape both languages must follow
    ├── en.ts                     # English copy
    ├── pt.ts                     # Portuguese copy
    ├── profile.ts                # Email, links and site URL
    └── metadata.ts               # Title, description, canonical and Open Graph

public/
├── fonts/                        # Inkburrow, the signature font
└── images/                       # Logo and project screenshots
```

## 🛠️ Technologies

| Technology | Usage |
| --- | --- |
| Next.js 16 | Framework, static rendering, image and font optimization |
| React 19 | UI |
| TypeScript | Language |
| Tailwind CSS 4 | Styling and design tokens |
| ESLint | Static analysis (`eslint-config-next`) |
| GitHub Actions | Lint, type check and build on every pull request |
| Vercel | Hosting, previews and production deploys |
| Big Shoulders · Instrument Sans · Inkburrow | Headings · text · signature |
| Claude Code | Development support with AI |

Node: 26 (`.nvmrc`)

## 🤖 Artificial Intelligence

Artificial Intelligence is part of this project's development process.

Claude Code was used for implementation, refactoring and exploring visual alternatives, while the direction and the final choices of content and design stayed with me. `CLAUDE.md` records the conventions it follows in this repository.

## 🚀 Getting started

### Prerequisites

- Node 26 (with [nvm](https://github.com/nvm-sh/nvm), `nvm install` reads the version from `.nvmrc`)

### Running the project

Clone the repository:

```
git clone https://github.com/ronipaschoal/site_3_0.git
```

Go to the directory:

```
cd site_3_0
```

Install dependencies:

```
npm install
```

Run the site:

```
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) for English or [http://localhost:3000/br](http://localhost:3000/br) for Portuguese.

### Other commands

| Command | What it does |
| --- | --- |
| `npm run lint` | Runs ESLint |
| `npm run typecheck` | Checks types |
| `npm run build` | Creates the production build |
| `npm run start` | Serves the production build |

## 🧪 Tests

There are no automated tests yet. Changes are checked with lint, type check and build, plus a visual review on phone, tablet and desktop sizes. See the roadmap below.

## 🔄 CI/CD

**CI** — a GitHub Actions workflow (`.github/workflows/ci.yaml`) runs on every pull request to `main`, on every push to `main`, and on manual runs. It installs the locked dependencies, then runs lint, type check and build. Any failure stops it.

**CD** — Vercel's GitHub integration deploys the site:

- a push to any other branch gets a preview URL
- a push or merge to `main` goes to production

Vercel doesn't wait for the workflow, so work goes through pull requests and is merged once the check passes.

## ♿ Accessibility

- **Motion** — with the system's reduce-motion setting on, the layers stay at rest and the signature appears already written, even if the setting changes while the page is open.
- **Structure** — one `<h1>`, an `<h2>` per section, landmarks and a skip link.
- **Language** — each version declares its own `lang`, and the language link is marked with the language it leads to.
- **Keyboard** — visible focus, and a phone menu built on the native `<dialog>`, which keeps focus inside and closes with Esc.
- **Scenery** — hidden from screen readers and ignored by the pointer.

## 🌐 API and data

The project has no backend and calls no external API. All content lives in the code, under `src/content/`.

## 🗺️ Roadmap

- [ ] Add screenshots to this README
- [ ] Add a share image for link previews
- [ ] Add a 404 page in the style of the site
- [ ] Add automated tests
- [x] Add a CI workflow with lint, type check and build

## 👨‍💻 Author

**Roni Paschoal**

Software developer working with React, Next.js, TypeScript, Angular and Node.js on the web, and Flutter on mobile.

[GitHub](https://github.com/ronipaschoal)

[LinkedIn](https://www.linkedin.com/in/roni-paschoal/)
