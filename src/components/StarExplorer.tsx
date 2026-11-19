import { useId, useState } from "react";
import { cn } from "@/lib/utils";

const pillars = [
  { name: "Fuel", text: "Real-fruit carbohydrates give you usable energy before you train.", ingredients: "Real-fruit carbs • Caffeine • L-theanine" },
  { name: "Performance", text: "PRE formulas support output and endurance so you can go all in.", ingredients: "Beta-alanine • Citrulline • Electrolytes" },
  { name: "Recovery", text: "POST formulas help your body rebuild and replenish after effort.", ingredients: "25 g whey isolate • Magnesium • Fruit fiber" },
  { name: "Vitality", text: "Real fruits and vegetables add everyday nutrition beyond the workout.", ingredients: "Spinach • Kiwi • Berries • Mango • Cherry" },
  { name: "Ease", text: "No powders to measure, produce to prep, or separate supplements. Add liquid, blend, go.", ingredients: "Pre-blended • Pre-portioned • Frozen fresh" },
];

type Point = [number, number];
const outer = Array.from({ length: 5 }, (_, i) => {
  const angle = (-90 + i * 72) * Math.PI / 180;
  return [100 + 86 * Math.cos(angle), 100 + 86 * Math.sin(angle)] as Point;
});
const inner = Array.from({ length: 5 }, (_, i) => {
  const angle = (-54 + i * 72) * Math.PI / 180;
  return [100 + 50 * Math.cos(angle), 100 + 50 * Math.sin(angle)] as Point;
});
const starPoints = outer.flatMap((point, i) => [point, inner[i]!]);

function roundedPolygonPath(points: Point[], radius = 10) {
  return points.map((point, i) => {
    const previous = points[(i + points.length - 1) % points.length]!;
    const next = points[(i + 1) % points.length]!;
    const toward = (target: Point): Point => {
      const dx = target[0] - point[0];
      const dy = target[1] - point[1];
      const distance = Math.hypot(dx, dy);
      const trim = Math.min(radius, distance / 2);
      return [point[0] + (dx / distance) * trim, point[1] + (dy / distance) * trim];
    };
    const start = toward(previous);
    const end = toward(next);
    return `${i === 0 ? "M" : "L"} ${start.join(" ")} Q ${point.join(" ")} ${end.join(" ")}`;
  }).join(" ") + " Z";
}

const starPath = roundedPolygonPath(starPoints);
const segments = outer.map((point, i) => {
  const previousInner = inner[(i + 4) % 5]!;
  return `M 100 100 L ${previousInner.join(" ")} L ${point.join(" ")} L ${inner[i]!.join(" ")} Z`;
});

export function StarExplorer() {
  const [active, setActive] = useState(0);
  const clipId = useId();
  const p = pillars[active]!;

  return (
    <div className="not-prose my-12 grid items-center gap-10 rounded-lg border border-border p-6 md:grid-cols-2 md:p-10">
      <svg viewBox="-35 -30 270 260" className="w-full max-w-md justify-self-center" role="group" aria-label="Five points of Forma">
        <defs>
          <clipPath id={clipId}><path d={starPath} /></clipPath>
        </defs>
        <path d={starPath} className="fill-muted" />
        <g clipPath={`url(#${clipId})`}>
          {segments.map((segment, i) => (
            <g
              key={pillars[i]!.name}
              role="button"
              tabIndex={0}
              aria-label={`Explore ${pillars[i]!.name}`}
              aria-pressed={active === i}
              className="group cursor-pointer outline-none"
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setActive(i);
                }
              }}
            >
              <path
                d={segment}
                className={cn(
                  "stroke-background transition-colors duration-200",
                  active === i ? "fill-foreground" : "fill-muted group-hover:fill-secondary group-focus:fill-secondary",
                )}
                strokeWidth={2}
              />
            </g>
          ))}
        </g>
        <path d={starPath} className="pointer-events-none fill-none stroke-foreground" strokeWidth={2} strokeLinejoin="round" />
        <circle cx={100} cy={100} r={25} className="pointer-events-none fill-background stroke-foreground" strokeWidth={1.5} />
        <text x={100} y={106} textAnchor="middle" className="pointer-events-none fill-foreground font-display text-lg">
          {String(active + 1).padStart(2, "0")}
        </text>
        {outer.map(([x, y], i) => (
          <text
            key={pillars[i]!.name}
            x={x}
            y={y + (y < 100 ? -22 : 30)}
            textAnchor="middle"
            className={cn("pointer-events-none fill-foreground text-[11px] font-semibold transition-opacity", active !== i && "opacity-60")}
          >
            {pillars[i]!.name}
          </text>
        ))}
      </svg>
      <div key={p.name} className="reveal-in" aria-live="polite">
        <p className="eyebrow">Point 0{active + 1}</p>
        <h3 className="mb-4 font-display text-4xl">{p.name}</h3>
        <p className="mb-5 leading-relaxed text-muted-foreground">{p.text}</p>
        <p className="text-xs font-semibold uppercase tracking-widest">{p.ingredients}</p>
      </div>
    </div>
  );
}
