# Portfolio Guidelines (portfolio-arnaud)

Active site source lives in `astro-version/` (Astro static build deployed via Cloudflare Pages from `origin/main`).

## Editorial & Content Rules

- **Language & Tone:** All site copy, cards, and case studies are in natural, direct **English** (Alan / Stripe Press bar: crisp, factual, first-person, zero fluff).
- **Hard Bans:**
  - Zero em-dashes (`\u2014`) and zero en-dashes (`\u2013`) in prose, frontmatter, and SVG text.
  - Zero hollow corporate or AI buzzwords (`scalable`, `disruptive`, `synergy`, `cutting-edge`, `seamless`, `leverage`, `actionable`, `game-changer`, `unlock`, `streamline`, `empower`, `delve`, `robust`, `next-gen`).
  - Never criticize or disparage other candidates, profiles, or tools.
  - Never invent metrics; label pilot sample sizes honestly (e.g., Day+1 / Day+2 vs Day+14).
- **Canonical Contact & Assets:**
  - Site: `https://arnaudduflot.com/`
  - Email: `duflot.arnaud@proton.me`
  - LinkedIn: `https://www.linkedin.com/in/arnaudduflot/`
  - CV PDF: keep `assets/cv-arnaud-duflot.pdf` and `astro-version/public/assets/cv-arnaud-duflot.pdf` identical.
- **Privacy:** Before saving or committing any screenshot, irreversibly redact private tokens, booking UUIDs, emails, or PII at the pixel level.

## Design System (Warm Oat Paper + Forest Ink)

- **Palette (calibrated for neutral daytime D65 screens, no Night Shift):**
  - Paper: `--bg: #EAE1CF`, `--surface: #F3ECE0`, `--bg-deep: #DFD4BF`, `--border: #CFC2AA`, `--border-strong: #B6A78C`
  - Ink & Accents: `--text: #173222`, `--text-muted: #37483E`, `--text-faint: #48574E`, `--accent: #246342`, `--accent-bright: #1B4D32`
- **Restraint:** Flat warm paper only. No background grid, no WebGL/Canvas particles, no animated SVG filaments, no neon glows.
- **Visual Consistency:**
  - `.btn--ghost` uses `background: transparent` with border (never glaring white).
  - Pure-white screenshots (emails, light portals) use `.img-warm` CSS tinting.
  - All text/background pairs must pass WCAG AA (`>= 4.5:1`), including muted captions, footer links, SVG labels, and code blocks (`github-light`).
  - Keep case study prose constrained to `680px` max width while diagrams and figures breathe up to `860px`.

## Technical & Deployment Rules

- **Astro ViewTransitions:** `BaseLayout.astro` enables `<ViewTransitions />`. Every client script must re-bind on `astro:page-load` or use guarded `document` event delegation so navigation never breaks buttons, videos, lightboxes, or mobile nav.
- **Local-First & Post-Deploy Verification:** Run `npm --prefix astro-version run build`, automated editorial/asset checks, and visual inspection (`rsvg-convert` for SVGs, local preview for pages) before declaring any change done. After any approved push to Cloudflare Pages, run a live `curl` check against `https://arnaudduflot.com/` and any modified `/scripts/*` or static endpoints to confirm the new body and `Cache-Control` headers are actually served in production (not masked by a stale CDN `HIT`).
- **CDN Cache Hygiene (`public/_headers`):** Reserve `immutable` / long `max-age` strictly for content-hashed `/_astro/*` assets. Keep unhashed `/scripts/*` on `public, max-age=0, must-revalidate` (and bump `?v=` on breaking script changes).
- **Cloudflare Pages Quota:** Never `git push` automatically after individual edits. Keep changes local and batch into a single grouped `git push` only when explicitly requested.

## Ongoing Case Study Lab Log (Hard Rule)

- **Radar X Strategic Case Study (`private-notes/radar-x-lab-log.md`, gitignored):** Every time a Radar X run digest, error-analysis finding, JS gate or workflow version change, local-model benchmark, operational incident, or real X/network conversion is discussed, immediately append or update the exact date, metrics, and decisions in `private-notes/radar-x-lab-log.md` in the same turn so zero detail is ever lost across sessions.
