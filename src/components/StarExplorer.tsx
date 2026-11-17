import { useState } from "react";
import { cn } from "@/lib/utils";

const pillars = [
  { name: "Fuel", text: "Real-fruit carbohydrates give you usable energy before you train.", ingredients: "Real-fruit carbs • Caffeine • L-theanine" },
  { name: "Performance", text: "PRE formulas support output and endurance so you can go all in.", ingredients: "Beta-alanine • Citrulline • Electrolytes" },
  { name: "Recovery", text: "POST formulas help your body rebuild and replenish after effort.", ingredients: "25 g whey isolate • Magnesium • Fruit fiber" },
  { name: "Vitality", text: "Real fruits and vegetables add everyday nutrition beyond the workout.", ingredients: "Spinach • Kiwi • Berries • Mango • Cherry" },
  { name: "Ease", text: "No powders to measure, produce to prep, or separate supplements. Add liquid, blend, go.", ingredients: "Pre-blended • Pre-portioned • Frozen fresh" },
];
const pts = Array.from({ length: 5 }, (_, i) => { const a = (-90 + i * 72) * Math.PI / 180; return [100 + 88 * Math.cos(a), 100 + 88 * Math.sin(a)] as [number, number]; });
const inner = Array.from({ length: 5 }, (_, i) => { const a = (-54 + i * 72) * Math.PI / 180; return [100 + 36 * Math.cos(a), 100 + 36 * Math.sin(a)] as [number, number]; });
const path = pts.flatMap((p, i) => [p, inner[i]!]).map(p => p.join(",")).join(" ");

export function StarExplorer() {
  const [active, setActive] = useState(0);
  const p = pillars[active]!;
  return (
    <div className="not-prose my-12 grid items-center gap-10 rounded-lg border border-border p-6 md:grid-cols-2 md:p-10">
      <svg viewBox="-20 -20 240 240" className="w-full max-w-sm justify-self-center" role="group" aria-label="Five points of Forma">
        <polygon points={path} className="fill-muted stroke-foreground" strokeWidth={1.5} />
        {pts.map(([x, y], i) => (
          <g key={i} role="button" tabIndex={0} aria-label={pillars[i]!.name} aria-pressed={active === i} className="cursor-pointer outline-none"
            onMouseEnter={() => setActive(i)} onClick={() => setActive(i)} onFocus={() => setActive(i)}>
            <circle cx={x} cy={y} r={active === i ? 14 : 9} className={cn("transition-all", active === i ? "fill-foreground star-pulse" : "fill-background stroke-foreground")} strokeWidth={1.5} />
            <text x={x} y={y + (y < 100 ? -20 : 28)} textAnchor="middle" className={cn("fill-foreground text-[11px] font-semibold", active !== i && "opacity-60")}>{pillars[i]!.name}</text>
          </g>))}
      </svg>
      <div key={p.name} className="reveal-in">
        <p className="eyebrow">Point 0{active + 1}</p>
        <h3 className="mb-4 font-display text-4xl">{p.name}</h3>
        <p className="mb-5 leading-relaxed text-muted-foreground">{p.text}</p>
        <p className="text-xs font-semibold uppercase tracking-widest">{p.ingredients}</p>
      </div>
    </div>
  );
}
