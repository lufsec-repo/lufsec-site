# lufsec.com

Main LufSec website, built with Astro and hosted on Cloudflare Pages.

- **Home** pulls the latest YouTube videos and blog posts at every deploy (with a saved fallback list in `src/data/videos.json`).
- **New blog posts** show on the home page at the next deploy. The video sync only triggers one when there is a new video, so push a commit here (or use Retry deployment in Cloudflare Pages) after publishing a post.
- **Edit links, courses, services and forms** in `src/site.ts`. Add each course's Udemy link to its `udemy` field.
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
