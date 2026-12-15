import raw from "../../data/restaurants.json";

export type Restaurant = {
  slug: string;
  name: string;
  cuisine: string;
  area: string;
  rating: number | null;
  reviews: number | null;
  placeId?: string;
  image: string;
};

const u = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&h=600&q=70`;

const FINE = ["1414235077428-338989a2e8c0", "1517248135467-4c7edcad34c4", "1555396273-367ea4eb4db5"];
const IMAGES: Record<string, string[]> = {
  Indian: [
    "1585937421612-70a008356fbe",
    "1565557623262-b51c2513a641",
    "1631452180519-c014fe946bc7",
    "1596797038530-2c107229654b",
    "1606491956689-2ea866880c84",
  ],
  Japanese: ["1579871494447-9811cf80d66c", "1569718212165-3a8278d5f624"],
  Italian: ["1551183053-bf91a1d81141", "1565299624946-b28f40a0ae38"],
  Greek: ["1555939594-58d7cb561ad1"],
  Vegetarian: ["1512621776951-a57141f2eefd"],
  Thai: ["1504674900247-0877df9cc836"],
  "Southeast Asian": ["1504674900247-0877df9cc836"],
  "Asian Fusion": ["1504674900247-0877df9cc836"],
};

export const CUISINE_EMOJI: Record<string, string> = {
  Indian: "🍛", Japanese: "🍣", Italian: "🍝", Chinese: "🥟", Thai: "🍜",
  Greek: "🥙", Spanish: "🥘", French: "🥂", Mexican: "🌮", Vegetarian: "🥗",
  "Modern Australian": "🦘", "Modern European": "🍷", "Asian Fusion": "🥢", "Southeast Asian": "🍲",
};

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const seen: Record<string, number> = {};
export const restaurants: Restaurant[] = raw.restaurants.map((r) => {
  const pool = IMAGES[r.cuisine] ?? FINE;
  const i = (seen[r.cuisine] = (seen[r.cuisine] ?? -1) + 1);
  return { ...r, slug: slugify(r.name), image: u(pool[i % pool.length]) } as Restaurant;
});

export const updated: string | null = raw.updated;
export const HERO_IMAGE = u("1414235077428-338989a2e8c0").replace("w=900&h=600", "w=1600&h=900");
