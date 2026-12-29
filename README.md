# Anoneurx team

The site at **team.anoneurx.com**: everyone at `/`, and a page each, such as `/insha`.
`/muhammadqasim` forwards to anoneurx.com/en-us/ceo.

## Run

```bash
npm install
npm run dev        # http://localhost:5195
npm run typecheck
npm run build      # needs a browser once: npx playwright install chromium
```

## Add someone

1. Add them to `src/data/teamPortfolios.ts`.
2. Add their address to `public/sitemap.xml`. The build renders every sitemap address to static HTML.

## Addresses and links

Code uses Anoneurx app paths (`/people/insha`). `src/lib/site.ts` turns them into real addresses.
Keep it in step with the website; only `CURRENT_SITE` differs.

## Deploy

Every push to `main` publishes to GitHub Pages. DNS: `CNAME` record `team` -> `anoneurxhost.github.io`.
