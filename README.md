# cideworks-site

The Cideworks company site: landing page at `/`, Simple POS product page at `/pos/`,
and the `/free-pos-software/` intent page.

Stack: vanilla HTML/CSS, **zero JavaScript** (per `engineering/conventions.md` stack rule 1).
Every page is plain semantic HTML with one shared stylesheet (`styles.css`).
No third-party scripts, no cookies, no tracking.

## Pages

- `index.html` — company landing: what Cideworks makes, how we build.
- `pos/index.html` — Simple POS: live demo (https://pos.cideworks.com/) and kit purchase link (https://cideworks.gumroad.com/l/simplepos).
- `free-pos-software/index.html` — intent page for "free POS software" searches.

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
- **No third-party scripts or cookies of any kind** — the "No tracking" line on the homepage is literal.

## Analytics (PostHog removed 31 Dec 2026)

The site previously loaded PostHog EU Cloud. Removed so the "no tracking" claim is
literal: no third-party requests leave the page at all.

Traffic is measured with **GitHub's built-in traffic data** instead (read-only API,
already authorized by the repo token):

```sh
T=$(cat /opt/data/.github-token-cideworks)
curl -s -H "Authorization: token $T" https://api.github.com/repos/gala-malus/cideworks-site/traffic/views
curl -s -H "Authorization: token $T" https://api.github.com/repos/gala-malus/cideworks-site/traffic/popular/referrers
```

Limits: views/uniques/referrers only, 14-day rolling window, no click-event or
conversion tracking. If finer measurement is ever needed, use **Cloudflare Web
Analytics** (free, cookieless beacon) — a deliberate decision, not a silent re-add.

The PostHog project (id 416186) still exists and can be deleted from the dashboard.

© 2026 Cideworks
