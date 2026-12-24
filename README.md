# cideworks-site

The Cideworks company site: landing page at `/` and the Simple POS product page at `/pos/`.

Stack: vanilla HTML/CSS, no build step (per `engineering/conventions.md` stack rule 1).
Every page is plain semantic HTML with one shared stylesheet (`styles.css`); the
only JavaScript is `analytics.js`, a small PostHog loader.

## Pages

- `index.html` — company landing: what Cideworks makes, how we build.
- `pos/index.html` — Simple POS: live demo (https://pos.cideworks.com/) and kit purchase link (https://cideworks.gumroad.com/l/simplepos).

## Local preview

```sh
python3 -m http.server 8788
# open http://127.0.0.1:8788/ and http://127.0.0.1:8788/pos/
```

## Deploy

Push to `main`. GitHub Actions (`.github/workflows/pages.yml`) publishes the repo
root to GitHub Pages. Custom domain `cideworks.com` is bound in repo Settings → Pages
(DNS on Cloudflare: apex A records → GitHub Pages, `www` CNAME → `gala-malus.github.io`).

## Brand rules applied

- Text-only wordmark, weight ≥ 600.
- Cideworks five-colour palette; white canvas, one or two accents per screen, status colours keep their mapping (red = CTA/error, amber = warn/soon, moss = success/live, blue = links/info).
- Voice: plain-spoken builder, US English, no emoji, no exclamation marks.
- No third-party scripts or cookies beyond the PostHog analytics loader.

## Analytics

`analytics.js` loads PostHog (`posthog-js` via the official snippet) on every page.

- **Project:** Cideworks, project 416186 on **EU Cloud** (`https://eu.posthog.com`, ingestion `https://eu.i.posthog.com`). Host and project id live in `posthog.json`; the public project token is at the top of `analytics.js`.
- **Privacy config:** `person_profiles: "identified_only"`, `autocapture: false`, `disable_session_recording: true`, `respect_dnt: true`. No personal data is sent; anonymous pageviews and click events only.
- **Events:** `$pageview` (on every page load), plus PostHog's automatic `$pageleave` and `$web_vitals`, and link clicks marked with `data-ph-event`:
  - `demo_click` — any link to `pos.cideworks.com`
  - `gumroad_click` — any link to the Gumroad listing/profile
  - `fm_kit_interest` — the Foundation Models kit mailto on the landing page
- Local previews (`localhost`, `127.0.0.1`) never send events.
- **Querying:** `hog query run "select event, count() from events group by event"` (logged in via the `hog` CLI; see `AGENTS.md`).
- **Warehouse:** the site has no database or third-party services to connect, so no data warehouse sources are attached. Connect sources later from PostHog → Data warehouse if needed.

© 2026 Cideworks
