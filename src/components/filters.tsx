"use client";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CUISINE_EMOJI } from "@/lib/restaurants";

export type FilterState = { cuisines: string[]; areas: string[]; minRating: number };

type Props = {
  state: FilterState;
  onChange: (s: FilterState) => void;
  cuisines: [string, number][];
  areas: [string, number][];
};

const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

function Group({ title, items, selected, onToggle, emoji }: {
  title: string; items: [string, number][]; selected: string[]; onToggle: (v: string) => void; emoji?: boolean;
}) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">{title}</h3>
      <ul className="space-y-2.5">
        {items.map(([name, n]) => (
          <li key={name}>
            <label className="flex cursor-pointer items-center gap-2.5 text-sm">
              <Checkbox checked={selected.includes(name)} onCheckedChange={() => onToggle(name)} />
              <span className="flex-1">{emoji && CUISINE_EMOJI[name] ? `${CUISINE_EMOJI[name]} ` : ""}{name}</span>
              <span className="text-xs text-muted-foreground">{n}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Filters({ state, onChange, cuisines, areas }: Props) {
  const active = state.cuisines.length + state.areas.length + (state.minRating ? 1 : 0);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">Filters</h2>
        {active > 0 && (
          <Button variant="ghost" size="sm" onClick={() => onChange({ cuisines: [], areas: [], minRating: 0 })}>
            Clear ({active})
          </Button>
        )}
      </div>
      <Group title="Cuisine" emoji items={cuisines} selected={state.cuisines}
        onToggle={(v) => onChange({ ...state, cuisines: toggle(state.cuisines, v) })} />
      <Separator />
      <Group title="Area" items={areas} selected={state.areas}
        onToggle={(v) => onChange({ ...state, areas: toggle(state.areas, v) })} />
      <Separator />
      <div>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Minimum rating</h3>
        <div className="flex flex-wrap gap-2">
          {[0, 4, 4.3, 4.5].map((r) => (
            <Button key={r} size="sm" variant={state.minRating === r ? "default" : "outline"}
              onClick={() => onChange({ ...state, minRating: r })}>
              {r === 0 ? "Any" : `${r}+ ★`}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
