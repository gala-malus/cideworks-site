# cideworks-site

The Cideworks company site: landing page at `/` and the Simple POS product page at `/pos/`.

Stack: vanilla HTML/CSS, no build step, no JavaScript (per `engineering/conventions.md` stack rule 1).
Every page is plain semantic HTML with one shared stylesheet (`styles.css`).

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
- No analytics, no third-party scripts, no cookies.

© 2026 Cideworks
