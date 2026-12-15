# Innovation – Best Restaurants in Melbourne

Static site listing Melbourne restaurants, filterable by cuisine and area, sortable by Google review rating.

- `data/restaurants.json` – the restaurant list (edit to add places)
- `scripts/update-ratings.mjs` – fills in Google ratings: `GOOGLE_MAPS_API_KEY=... node scripts/update-ratings.mjs`
- Deploy: import this repo in Vercel (no build settings needed).
