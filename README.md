# AFM SecureDesk — landing page

Ported from the single-file HTML demo into TanStack Start + React 19 + TypeScript + Tailwind CSS 4, deployed to
Cloudflare Workers — matching the stack used by pestaway-solution-hub.

## What changed from the demo, and why

See the original brief for the full list. In short:

- **Lead capture everywhere**: nav button, hero buttons, a full check-up form (`/#book`), and a mobile sticky bar.
  The form calls `submitLead()`, a TanStack Start server function (`src/server/leads.ts`), which stores the lead
  in a Cloudflare D1 table (shape: `name, contact, phone, email, businessType, staffCount, message, createdAt,
  source`).
- **Contrast fixed**: `--text-dim` raised from `#3c3c3c` to `#9a9a9a` and `--text-mid` to `#b5b5b5` — both now pass
  WCAG AA (4.5:1) on black at rest, not just once "revealed." The scroll-reveal animation is still there but is
  now a subtle lift, not a dark-to-readable swing, and it's one-shot — nothing un-lights when you scroll back
  past it (see `src/hooks/useLandingAnimations.ts`).
- **Unbacked claims removed**: the privacy section no longer claims "encrypted storage" or "hosted in India,
  DPDP Act" — SecureDesk doesn't do that yet. It now states three things that are actually true today. The
  sample report is labeled "Sample report — not a real client."
- **New sections**: AFM advantage (after hero), pricing (after report), "why now" stats, credentials strip (all
  marked TODO until real), FAQ, lead form.
- **Smaller fixes**: `<title>`/viewport/meta description/OG tags/favicon/LocalBusiness schema are now properly in
  `<head>` via the root route's `head()` function (TanStack Start's `<HeadContent />`); headings are sentence
  case; the `[boot]` prefix and "scroll" hint are gone; hero wordmark is smaller so the CTA sits above the fold
  on mobile.

## Where to edit things

**Prices, contact details, FAQ, credentials, "why now" stats, the sample report** — all in one file:
[`src/config/site.ts`](src/config/site.ts). Nothing else needs to change for a copy/price update. Anything marked
`TODO` is a placeholder — the UI renders it honestly (e.g. a price shows "Starting from ₹TODO", a credential
shows "TODO — not yet certified") rather than hiding the gap, so it's obvious what's still unfinished on the
live site. Find every one with:

```bash
grep -rn "TODO" src wrangler.toml
```

**Section copy and layout** — each section is its own component in `src/components/`, named for what it shows
(`Hero.tsx`, `PricingSection.tsx`, `FaqSection.tsx`, etc.). The page itself is assembled in
`src/routes/index.tsx`, in the order sections appear.

**Colors, spacing, animation timing** — `src/styles/app.css`. It's one stylesheet with CSS custom properties at
the top (`--signal` green, `--signal-blue` blue, `--text-*` for the three text tones) — change a property once,
it updates everywhere.

**Scroll animations / the reveal behavior** — `src/hooks/useLandingAnimations.ts`. This is the one file that
talks to the DOM imperatively (IntersectionObserver, the score dial's count-up, the process rail, the cursor
glow) rather than through React state — ported close to the original vanilla JS on purpose, so the two stay easy
to compare. All reveals are one-shot (see the top-of-file comment).

## Running locally

```bash
npm install
npm run dev
```

This runs the Vite dev server. The lead form will still submit, but without a D1 binding available in plain
`vite dev` it logs the lead to the console instead of writing to a database (see `src/server/leads.ts`) — that's
expected, not a bug. To test the real D1 path locally, use `wrangler dev` once the project is built and the
database exists (see below).

**First run only**: TanStack Start's Vite plugin generates `src/routeTree.gen.ts` automatically from the files in
`src/routes/`. It's gitignored — if you ever see an import error for it, run `npm run dev` or `npm run build`
once and it'll be created.

## Setting up the database (one-time)

```bash
npx wrangler d1 create afm_securedesk
# paste the database_id it prints into wrangler.toml
npm run db:migrate:remote
```

For local testing against D1: `npm run db:migrate:local`, then `npx wrangler dev` (not `vite dev`) so the D1
binding is actually present.

## Deploying

```bash
npm run build
npm run deploy
```

This builds the app and runs `wrangler deploy`. Make sure `wrangler.toml`'s `database_id` is filled in first —
it's currently a TODO placeholder.

## Verified in this environment, and what that required

I actually ran `npm install`, `npm run typecheck`, and a full `vite build` against this code (not just written it
and assumed) — both the client bundle and the Cloudflare-targeted SSR/server bundle build cleanly, and
`tsc --noEmit` passes with zero errors. A few things were needed to get there, worth knowing about:

- **This machine's installed Node is v16.17.1** — too old for this toolchain (Vite 8/the `rolldown` bundler it
  can pull in needs Node ≥20.19; some Cloudflare tooling wants ≥22.19). I didn't touch the system Node install;
  I downloaded a portable Node 22.21 into a temp folder and used it only for this verification. **Make sure
  whatever machine actually develops/deploys this has Node ≥20 installed** (22 LTS is the safe choice) — this
  isn't optional for this stack.
- **The TanStack Start / Vite / Cloudflare plugin versions genuinely conflict at their "latest" ranges right
  now.** The newest `@tanstack/react-start` requires Vite 8, but the newest `@cloudflare/vite-plugin` (v2) has
  dropped `wrangler.toml` support entirely in favor of a new `cloudflare.config.ts` + a new `cf` CLI that's
  clearly still rough (its own documented `cf migrate` command doesn't exist yet in the published build). Rather
  than chase a moving target, this project is pinned to a combination that's actually compatible and still uses
  the standard, well-documented `wrangler.toml` workflow:
  - `@tanstack/react-start` / `@tanstack/react-router`: `1.130.0` (exact, not `^`)
  - `vite`: `^6.1.0`
  - `@cloudflare/vite-plugin`: `^1.0.0`
  - `@vitejs/plugin-react`: `^4.7.0` (pinned explicitly — without this, npm resolves a v6 that requires Vite 8
    and the conflict comes back)

  **Don't casually run `npm update` on these four.** If you do want to move to the new Cloudflare v2 plugin
  later, that's a deliberate migration (new config file, new CLI), not a version bump.
- **`vite.config.ts` needs two small things current docs don't make obvious**: `tanstackStart({
  customViteReactPlugin: true })` plus an explicit `@vitejs/plugin-react` in the plugins array (Start stopped
  auto-configuring it), and `cloudflare:workers` (the virtual module `src/server/leads.ts` imports to reach the
  D1 binding) has to be listed under both `ssr.external` and `build.rollupOptions.external` or the SSR build
  fails trying to resolve it as a real package.
- **`wrangler.toml` deliberately has no `main` or `[assets]` field.** Earlier attempts that hand-specified
  `main = "dist/server/server.js"` failed because that path doesn't exist until *after* a build — the plugin
  expects to detect the TanStack Start output itself and fill those in.
- **The leads endpoint is a TanStack Start server function (`src/server/leads.ts`, `createServerFn`), not a REST
  route.** An earlier version of this file used `createServerFileRoute`, which doesn't exist in the installed
  API — that's a real, now-fixed bug, not a style choice.

## Known gaps — still worth checking before launch

- **I could not actually exercise `wrangler dev` / a live D1 write** — that needs a real Cloudflare account and
  an actual `database_id`, which is still a `TODO` in `wrangler.toml`. The build compiles cleanly, which means
  the binding plumbing is structurally correct, but send yourself a real test submission after
  `wrangler d1 create` + `npm run db:migrate:remote` before trusting it in production.
- **Lighthouse scores, and a visual check at 360px/768px/1440px**: not run — that needs the dev server actually
  open in a browser, which this text-only verification pass didn't do. The CSS targets those breakpoints
  deliberately (see the media queries in `app.css`), but give it a manual look, especially on a real phone.
- **Privacy policy retention period** (`src/routes/privacy-policy.tsx`) is left as an explicit TODO — DPDP
  requires actually stating a retention period, and this file calls that out rather than inventing one.
- **pestaway-solution-hub conventions**: this project wasn't scaffolded by copying that repo (it wasn't
  available to reference), so some conventions — linting setup, folder naming, shared UI primitives — may not
  match it exactly. Worth a diff against that repo before merging the two codebases' tooling.
