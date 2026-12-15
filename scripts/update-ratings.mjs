// Refreshes ratings from the Google Places API (New). Needs Node 18+.
// Usage: GOOGLE_MAPS_API_KEY=... node scripts/update-ratings.mjs
import { readFile, writeFile } from 'node:fs/promises';

const key = process.env.GOOGLE_MAPS_API_KEY;
if (!key) { console.error('Set GOOGLE_MAPS_API_KEY'); process.exit(1); }

const file = new URL('../data/restaurants.json', import.meta.url);
const data = JSON.parse(await readFile(file, 'utf8'));

for (const r of data.restaurants) {
  const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': key,
      'X-Goog-FieldMask': 'places.id,places.displayName,places.rating,places.userRatingCount,places.businessStatus'
    },
    body: JSON.stringify({ textQuery: `${r.name} ${r.area} Melbourne`, maxResultCount: 1 })
  });
  const p = (await res.json()).places?.[0];
  if (!p) { console.warn('No match:', r.name); continue; }
  if (p.businessStatus && p.businessStatus !== 'OPERATIONAL') console.warn('Not operational:', r.name, p.businessStatus);
  Object.assign(r, { placeId: p.id, rating: p.rating ?? null, reviews: p.userRatingCount ?? null });
  console.log(`${r.name}: ${r.rating} (${r.reviews}) → matched "${p.displayName?.text}"`);
}
data.updated = new Date().toISOString().slice(0, 10);
await writeFile(file, JSON.stringify(data, null, 2) + '\n');
