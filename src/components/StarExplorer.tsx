import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import { Activity, Feather, Heart, RotateCcw, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const pillars = [
  { name: "Fuel", text: "Providing useful nutritional fuel.", color: "fuel", icon: Zap },
  { name: "Performance", text: "Supporting physical performance.", color: "performance", icon: Activity },
  { name: "Recovery", text: "Supporting replenishment and recovery.", color: "recovery", icon: RotateCcw },
  { name: "Vitality", text: "Contributing to overall nutritional support.", color: "vitality", icon: Heart },
  { name: "Ease", text: "Making performance nutrition easier to use consistently.", color: "ease", icon: Feather },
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
  const Icon = p.icon;
  const tip = outer[active];
  return <div className="star-experience not-prose grid items-center md:grid-cols-[1.2fr_1fr]">
    <div className="star-visual">
    <svg viewBox="-35 -30 270 265" className="forma-star" role="group" aria-label="Five points of Forma">
      <defs>
        <clipPath id={id}><path d={starPath} /></clipPath>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <path d={starPath} className="star-guide" transform="translate(-12 -12) scale(1.12)" />
      <path d={starPath} className="star-guide star-guide-outer" transform="translate(-22 -22) scale(1.22)" />
      <g clipPath={`url(#${id})`}>{pillars.map((pillar, i) => {
        const tip = outer[i], before = inner[(i + 4) % 5], after = inner[i];
        if (!tip || !before || !after) return null;
        const ArmIcon = pillar.icon;
        return <g key={pillar.name} role="button" tabIndex={0} aria-label={`Explore ${pillar.name}`} aria-pressed={active === i} aria-controls={`${id}-description`} className={cn("star-point", `star-${pillar.color}`, active === i && "is-active")} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)} onFocus={() => setActive(i)} onKeyDown={event => {
          if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setActive(i); }
          if (["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"].includes(event.key)) {
            event.preventDefault();
            const next = event.key === "Home" ? 0 : event.key === "End" ? pillars.length - 1 : (i + (event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1) + pillars.length) % pillars.length;
            setActive(next);
            const target = event.currentTarget.parentElement?.children.item(next);
            if (target instanceof SVGElement) target.focus();
          }
        }}>
          <path className="star-facet" filter={active === i ? `url(#${id}-glow)` : undefined} d={`M 100 100 L ${before.join(" ")} L ${tip.join(" ")} L ${after.join(" ")} Z`} />
          <path className="star-facet-shine" d={`M 100 100 L ${before.join(" ")} L ${tip.join(" ")} Z`} />
          <ArmIcon x={100 + (tip[0] - 100) * .6 - 7} y={100 + (tip[1] - 100) * .6 - 7} width={14} height={14} strokeWidth={1.8} className="star-arm-icon" />
          <text x={100 + (tip[0] - 100) * .82} y={103 + (tip[1] - 100) * .82} textAnchor="middle" className="star-number">0{i + 1}</text>
        </g>;
      })}</g>
      {tip && <path key={active} d={`M 100 100 L ${tip.join(" ")}`} className="star-energy-trail" />}
      <path d={starPath} className="star-outline pointer-events-none" />
      <circle cx={100} cy={100} r={29} className="star-center-halo pointer-events-none"/>
      <circle cx={100} cy={100} r={25} className="star-center pointer-events-none"/>
      <image href="/images/forma-teal-logo.png" x={80} y={94.8} width={40} height={10.4} className="pointer-events-none" aria-label="Forma logo" />
      {outer.map(([x, y], i) => <text key={i} x={x} y={y + (y < 100 ? -17 : 25)} textAnchor="middle" className={cn("star-label", active === i && "is-active")}>{pillars[i]?.name}</text>)}
    </svg>
    <div className="star-point-controls" aria-label="Forma values">{pillars.map((pillar, i) => <Button key={pillar.name} variant="outline" className={cn("star-select", `star-${pillar.color}`)} aria-pressed={active === i} aria-controls={`${id}-description`} onClick={() => setActive(i)}>{pillar.name}</Button>)}</div>
    </div>
    <div id={`${id}-description`} className={cn("star-detail", `star-${p.color}`)} aria-live="polite" aria-atomic="true">
      <div className="star-detail-heading"><p className="eyebrow">The five points of Forma</p><span className="star-detail-count">0{active + 1} / 05</span></div>
      <div key={p.name} className="reveal-in"><h3>{p.name}</h3><Icon className="star-detail-icon mb-5" strokeWidth={1.5} aria-hidden="true"/><p className="star-detail-copy">{p.text}</p></div>
      <div className="star-detail-progress" aria-hidden="true">{pillars.map((pillar, i) => <span key={pillar.name} className={cn(`star-${pillar.color}`, active === i && "is-active")} />)}</div>
    </div>
  </div>;
}
