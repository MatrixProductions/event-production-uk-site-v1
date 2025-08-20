# Event Production UK — by Matrix Productions

Next.js (App Router) + Tailwind site for **event-production.uk**.

## Quick start
```bash
npm i
npm run dev
# open http://localhost:3000
```

## Deploy (Vercel)
1) Push to GitHub.
2) Vercel → New Project → Import repo → Deploy.
3) Settings → Domains → add **event-production.uk**.

## Contact form
Posts to `/api/contact` (returns success only). Wire to email in `app/api/contact/route.ts`.
