import Image from "next/image";
import { ExternalLink, MapPin, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Restaurant } from "@/lib/restaurants";

const mapsUrl = (r: Restaurant) =>
  r.placeId
    ? `https://www.google.com/maps/place/?q=place_id:${r.placeId}`
    : `https://www.google.com/maps/search/${encodeURIComponent(`${r.name} ${r.area} Melbourne`)}`;

export function RestaurantCard({ r, rank }: { r: Restaurant; rank?: number }) {
  return (
    <Card className="group overflow-hidden pt-0 transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image
          src={r.image}
          alt={`${r.cuisine} food at ${r.name}`}
          fill
          sizes="(min-width:1280px) 25vw, (min-width:768px) 33vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {rank && (
          <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-xs font-semibold shadow">
            #{rank}
          </span>
        )}
        <Badge className="absolute right-3 top-3">{r.cuisine}</Badge>
      </div>
      <CardContent className="flex flex-1 flex-col gap-3">
        <div>
          <h3 className="text-lg font-semibold leading-tight">{r.name}</h3>
          <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="size-3.5" /> {r.area}, Melbourne
          </p>
        </div>
        <div className="mt-auto flex items-center justify-between">
          {r.rating != null ? (
            <div className="flex items-center gap-1.5">
              <Star className="size-4 fill-amber-400 text-amber-400" />
              <span className="font-semibold">{r.rating.toFixed(1)}</span>
              <span className="text-sm text-muted-foreground">({(r.reviews ?? 0).toLocaleString()})</span>
            </div>
          ) : (
            <span className="text-sm text-muted-foreground">Google rating pending</span>
          )}
          <a
            href={mapsUrl(r)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            Map <ExternalLink className="size-3.5" />
          </a>
        </div>
      </CardContent>
    </Card>
  );
}
