# lufsec.com

Main LufSec website, built with Astro and hosted on Cloudflare Pages.

- **Home** pulls the latest YouTube videos and blog posts at every deploy (with a saved fallback list in `src/data/videos.json`).
- **New videos and blog posts** are picked up every hour by `.github/workflows/update-videos.yml`, which commits the change and makes Cloudflare Pages redeploy. To refresh right away, run it by hand from the Actions tab.
- **Edit links, courses, services and forms** in `src/site.ts`. Add each course's Udemy link to its `udemy` field.
- **Training pages** (`/training/<slug>/`) are where outside training catalogs send people. Edit them in `src/training.ts`; never change a slug, because catalogs link to it.
- **Cheat sheet**: `/training/llm-security-cheat-sheet/` asks for an email (Kit), then opens `/download/`. The PDF is `public/downloads/llm-prompt-injection-cheat-sheet.pdf`.
- **Legal pages:** `src/pages/privacy.md` and `src/pages/terms.md`.
- **Old Thinkific URLs** are redirected in `public/_redirects`. Student, purchase and download links go to https://lufsec.thinkific.com while that school stays online.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
```

## Deploy

Cloudflare Pages, connected to this repo:
- Framework preset: Astro · Build command: `npm run build` · Output: `dist`
- Environment variable: `NODE_VERSION` = `22.23.5`
- Custom domains: `www.lufsec.com` and `lufsec.com`
