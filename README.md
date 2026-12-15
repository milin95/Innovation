# Melbourne Eats

Next.js 16 + Tailwind + shadcn/ui site listing Melbourne restaurants, filterable by cuisine and area and sortable by Google review rating.

## Develop
```
npm install
npm run dev
```

## Data
- `data/restaurants.json` – the restaurant list (edit to add places).
- `scripts/update-ratings.mjs` – fills in Google ratings via the Places API (New):
  `GOOGLE_MAPS_API_KEY=... node scripts/update-ratings.mjs`, then commit the updated JSON.

Photos are from Unsplash (see `src/lib/restaurants.ts`).

## Deploy
Import the repo in Vercel – the Next.js preset is detected automatically.
