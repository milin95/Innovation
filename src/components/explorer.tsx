"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import { ChefHat, Search, SlidersHorizontal, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ThemeToggle } from "@/components/theme-toggle";
import { Filters, type FilterState } from "@/components/filters";
import { RestaurantCard } from "@/components/restaurant-card";
import { CUISINE_EMOJI, HERO_IMAGE, restaurants, updated } from "@/lib/restaurants";

type Sort = "rating" | "reviews" | "name";
const SORTS: [Sort, string][] = [["rating", "Top rated"], ["reviews", "Most reviewed"], ["name", "A–Z"]];

const countBy = (key: "cuisine" | "area") => {
  const m = new Map<string, number>();
  restaurants.forEach((r) => m.set(r[key], (m.get(r[key]) ?? 0) + 1));
  return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
};

export function Explorer() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("rating");
  const [f, setF] = useState<FilterState>({ cuisines: [], areas: [], minRating: 0 });
  const cuisines = useMemo(() => countBy("cuisine"), []);
  const areas = useMemo(() => countBy("area"), []);

  const rows = useMemo(() => {
    const n = (v: number | null) => v ?? -1;
    const s = q.trim().toLowerCase();
    return restaurants
      .filter((r) =>
        (!f.cuisines.length || f.cuisines.includes(r.cuisine)) &&
        (!f.areas.length || f.areas.includes(r.area)) &&
        (!f.minRating || n(r.rating) >= f.minRating) &&
        (!s || `${r.name} ${r.cuisine} ${r.area}`.toLowerCase().includes(s)))
      .sort((a, b) =>
        sort === "name" ? a.name.localeCompare(b.name)
        : sort === "reviews" ? n(b.reviews) - n(a.reviews)
        : n(b.rating) - n(a.rating) || n(b.reviews) - n(a.reviews) || a.name.localeCompare(b.name));
  }, [q, sort, f]);

  const hasRatings = restaurants.some((r) => r.rating != null);
  const filters = <Filters state={f} onChange={setF} cuisines={cuisines} areas={areas} />;

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4">
          <a href="#" className="flex items-center gap-2 font-semibold">
            <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
              <ChefHat className="size-5" />
            </span>
            <span className="hidden font-heading text-lg tracking-tight sm:inline">Melbourne Eats</span>
          </a>
          <div className="relative mx-auto w-full max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search restaurant, cuisine or suburb…"
              className="pl-9" aria-label="Search restaurants" />
          </div>
          <Sheet>
            <SheetTrigger render={<Button variant="outline" size="icon" className="lg:hidden" aria-label="Filters" />}>
              <SlidersHorizontal className="size-4" />
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader><SheetTitle>Filter restaurants</SheetTitle></SheetHeader>
              <ScrollArea className="min-h-0 flex-1 px-4 pb-6">{filters}</ScrollArea>
            </SheetContent>
          </Sheet>
          <ThemeToggle />
        </div>
      </header>

      <section className="relative isolate overflow-hidden">
        <Image src={HERO_IMAGE} alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
        <div className="mx-auto max-w-7xl px-4 py-16 text-white md:py-24">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm backdrop-blur">
            <Utensils className="size-4" /> {restaurants.length} restaurants · {cuisines.length} cuisines
          </p>
          <h1 className="max-w-2xl text-5xl leading-[1.05] md:text-7xl">
            Find Melbourne&apos;s best restaurants
          </h1>
          <p className="mt-5 max-w-xl text-lg font-light text-white/85">
            Browse by cuisine and suburb, ranked by Google reviews.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {cuisines.slice(0, 7).map(([c]) => (
              <Button key={c} size="sm" variant="secondary" className="rounded-full"
                onClick={() => { setF({ ...f, cuisines: [c] }); document.getElementById("results")?.scrollIntoView({ behavior: "smooth" }); }}>
                {CUISINE_EMOJI[c]} {c}
              </Button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-7xl flex-1 gap-8 px-4 py-8">
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-xl border bg-card p-5">{filters}</div>
        </aside>

        <main id="results" className="min-w-0 flex-1 scroll-mt-24">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              {rows.length} restaurant{rows.length === 1 ? "" : "s"}
              {updated ? ` · ratings updated ${updated}` : ""}
            </p>
            <div className="flex gap-1.5">
              {SORTS.map(([v, label]) => (
                <Button key={v} size="sm" variant={sort === v ? "default" : "outline"} onClick={() => setSort(v)}>
                  {label}
                </Button>
              ))}
            </div>
          </div>
          {!hasRatings && (
            <p className="mb-5 rounded-lg border border-dashed p-3 text-sm text-muted-foreground">
              Google ratings haven&apos;t been loaded yet, so &quot;Top rated&quot; falls back to A–Z order.
            </p>
          )}
          {rows.length ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {rows.map((r, i) => (
                <RestaurantCard key={r.slug} r={r} rank={sort === "rating" && r.rating != null ? i + 1 : undefined} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed py-20 text-center text-muted-foreground">
              No restaurants match. Try clearing some filters.
            </div>
          )}
        </main>
      </div>

      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        <p>Ratings from Google reviews · Photos from Unsplash · Check opening hours before you go.</p>
      </footer>
    </div>
  );
}
