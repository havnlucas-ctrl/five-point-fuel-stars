import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import logo from "@/assets/forma-teal-logo.png.asset.json";

const pillars = [
  { name: "Fuel", text: "Providing useful nutritional fuel.", color: "fuel" },
  { name: "Performance", text: "Supporting physical performance.", color: "performance" },
  { name: "Recovery", text: "Supporting replenishment and recovery.", color: "recovery" },
  { name: "Vitality", text: "Contributing to overall nutritional support.", color: "vitality" },
  { name: "Ease", text: "Making performance nutrition easier to use consistently.", color: "ease" },
];
type Point = [number, number];
const outer: Point[] = Array.from({ length: 5 }, (_, i) => {
  const angle = (-90 + i * 72) * Math.PI / 180;
  return [100 + 86 * Math.cos(angle), 100 + 86 * Math.sin(angle)];
});
const inner: Point[] = Array.from({ length: 5 }, (_, i) => {
  const angle = (-54 + i * 72) * Math.PI / 180;
  return [100 + 46 * Math.cos(angle), 100 + 46 * Math.sin(angle)];
});
const starPoints = outer.flatMap((point, i) => { const next = inner[i]; return next ? [point, next] : [point]; });
function roundedPolygonPath(points: Point[], radius = 12) {
  return points.map((point, i) => {
    const previous = points[(i + points.length - 1) % points.length];
    const next = points[(i + 1) % points.length];
    if (!previous || !next) return "";
    const toward = (target: Point): Point => {
      const dx = target[0] - point[0], dy = target[1] - point[1];
      const distance = Math.hypot(dx, dy), trim = Math.min(radius, distance / 2);
      return [point[0] + dx / distance * trim, point[1] + dy / distance * trim];
    };
    return `${i === 0 ? "M" : "L"} ${toward(previous).join(" ")} Q ${point.join(" ")} ${toward(next).join(" ")}`;
  }).join(" ") + " Z";
}
const starPath = roundedPolygonPath(starPoints);
export function StarExplorer() {
  const [active, setActive] = useState(0);
  const id = useId();
  const p = pillars[active];
  if (!p) return null;
  return <div className="star-experience not-prose grid items-center gap-8 md:grid-cols-[1.15fr_1fr]">
    <svg viewBox="-35 -25 270 255" className="forma-star w-full max-w-xl justify-self-center" role="group" aria-label="Five points of Forma">
      <defs><clipPath id={id}><path d={starPath} /></clipPath><linearGradient id={`${id}-shine`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" className="star-shine-start"/><stop offset="1" className="star-shine-end"/></linearGradient></defs>
      <g clipPath={`url(#${id})`}>{pillars.map((pillar, i) => {
        const tip = outer[i], before = inner[(i + 4) % 5], after = inner[i];
        if (!tip || !before || !after) return null;
        return <g key={pillar.name} role="button" tabIndex={0} aria-label={`Explore ${pillar.name}`} aria-pressed={active === i} aria-controls={`${id}-description`} className={cn("star-point", `star-${pillar.color}`, active === i && "is-active")} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)} onFocus={() => setActive(i)} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setActive(i); } }}>
          <path d={`M 100 100 L ${before.join(" ")} L ${tip.join(" ")} L ${after.join(" ")} Z`} strokeWidth={1.5}/>
          <text x={100 + (tip[0] - 100) * .62} y={105 + (tip[1] - 100) * .62} textAnchor="middle" className="star-number">0{i + 1}</text>
        </g>;
      })}</g>
      <path d={starPath} fill={`url(#${id}-shine)`} className="pointer-events-none" />
      <path d={starPath} className="star-outline pointer-events-none" strokeWidth={1}/>
      <circle cx={100} cy={100} r={27} className="star-center pointer-events-none"/>
      <image href={logo.url} x={78} y={94.3} width={44} height={11.4} className="pointer-events-none" aria-label="Forma logo" />
      {outer.map(([x, y], i) => <text key={i} x={x} y={y + (y < 100 ? -17 : 25)} textAnchor="middle" className={cn("star-label", active === i && "is-active")}>{pillars[i]?.name}</text>)}
    </svg>
    <div id={`${id}-description`} className={cn("star-description", `star-${p.color}`)} aria-live="polite"><div key={p.name} className="reveal-in"><p className="eyebrow">THE FIVE POINTS OF FORMA · 0{active + 1}</p><div className="star-connector mb-7" aria-hidden="true"/><h3 className="mb-5 font-display text-4xl">{p.name}</h3><p className="max-w-sm text-xl leading-relaxed text-muted-foreground">{p.text}</p></div><p className="mt-10 text-xs font-semibold text-muted-foreground">FUEL / PERFORMANCE / RECOVERY / VITALITY / EASE</p></div>
  </div>;
}
