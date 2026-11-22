# NOVA — Interior Design & Furniture Studio

A premium, editorial marketing site for **NOVA**, an interior-design and
furniture studio. Warm-neutral luxury aesthetic inspired by the Avéon
reference and the attached `design.md` system.

## Stack

- **Next.js 14** (App Router) + **React 18**
- **TypeScript**
- **Tailwind CSS** (custom warm-neutral design tokens)
- **Framer Motion** (section reveals, carousel, accordion, count-ups)
- **Lucide** icons
- Fonts: **Cormorant Garamond** (display) + **Manrope** (body), via Google Fonts

## Getting started

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Run it from VS Code

1. Open this folder in VS Code (`File → Open Folder…`). When prompted,
   install the recommended extensions (Tailwind CSS IntelliSense, Prettier,
   ESLint).
2. First time only — install dependencies: open the Command Palette
   (`Ctrl/Cmd + Shift + P`) → **Tasks: Run Task** → **Install dependencies**
   (or just run `npm install` in the terminal).
3. Press **F5** (or Run → Start Debugging) and pick
   **▶ Run NOVA (dev server + open browser)**. VS Code starts the dev server
   and opens the site in your browser automatically.

You can also start it from **Tasks: Run Task → Dev server**, or run the
**Production build** task the same way.

Build for production:

```bash
npm run build
npm start
```

## Deploy to Vercel

This is a standard Next.js app — Vercel detects everything automatically (no
config needed). Two ways to go live:

**Option A — Vercel CLI (fastest):**

```bash
npm i -g vercel
vercel          # first run: log in + link the project (follow the prompts)
vercel --prod   # deploy to production
```

**Option B — GitHub + Vercel dashboard (auto-deploys on every push):**

1. Push this folder to a GitHub repo (a git repo is already initialized):
   ```bash
   git remote add origin https://github.com/<you>/nova-studio.git
   git push -u origin main
   ```
2. Go to <https://vercel.com/new>, import the repo, and click **Deploy**.
   Every future `git push` redeploys automatically.

**Custom domain:** add it in the Vercel project settings, then set the
`NEXT_PUBLIC_SITE_URL` environment variable to that domain (e.g.
`https://nova.com.np`) so canonical URLs, `robots.txt` and the sitemap use it.
Until then, URLs fall back to your Vercel production URL automatically.

## Project structure

```
src/
  app/
    layout.tsx        Root layout, fonts, metadata, skip-link
    page.tsx          Section composition
    globals.css       Tokens, base styles, utilities, reduced-motion
  components/
    ui/               Container, Reveal, Button, Eyebrow, Wordmark,
                      Monogram, CountUp, LiveDate, Newsletter
    sections/         Navbar, Hero, TrustIntro, StudioIntro, Services,
                      Philosophy, SelectedWork, Testimonials, Stats,
                      ClientStories, Process, Faq, Journal, Cta, Footer
  lib/
    content.ts        All copy, projects, services, FAQ, journal (edit here)
    motion.ts         Shared animation variants
    cn.ts             Classname helper
public/
  images/             Brand photography (armchair, bathroom, lounge chair, logo)
```

## Editing content

All text, projects, services, testimonials, FAQ and journal entries live in
`src/lib/content.ts`. Change copy there and every section updates.

## Notes

- Imagery uses the four supplied studio photos, art-directed across sections.
  Drop additional photography into `public/images/` and reference it from
  `content.ts` to expand the project grid or journal.
- The palette follows `design.md` (warm neutrals + a restrained bronze accent).
  The brand logo's teal appears only as a subtle ring in the wordmark, to keep
  the editorial direction intact — easy to adjust in `Wordmark.tsx`.
- Fully responsive (desktop / tablet / mobile), keyboard-accessible, and
  respects `prefers-reduced-motion`.
