import { pouchStars } from "@/lib/pouch-stars";
import { useEffect, useRef, useState } from "react";
import { Check, Plus, RotateCcw, Power } from "lucide-react";
import { Button } from "@/components/ui/button";
import { lineup } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

export const liquids = [
  { id: "juice", name: "Fruit Juice", note: "Bright, sweet and vibrant", swatch: "liquid-juice" },
  { id: "milk", name: "Milk", note: "Creamy and rich", swatch: "liquid-milk" },
  { id: "water", name: "Water", note: "Clean and refreshing", swatch: "liquid-water" },
] as const;
type Stage = "idle" | "blending" | "done";
const starSpots = [{ x: 86, y: 232, r: -14 }, { x: 128, y: 238, r: 18 }, { x: 108, y: 206, r: 4 }];

export function BlenderStudio() {
  const [slug, setSlug] = useState<string>(lineup[0]!.slug);
  const [liquid, setLiquid] = useState<(typeof liquids)[number]["id"]>("juice");
  const [stage, setStage] = useState<Stage>("idle");
  const [added, setAdded] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const { add } = useCart();
  const flavor = lineup.find(f => f.slug === slug)!;
  const liq = liquids.find(l => l.id === liquid)!;
  const flavorKey = flavor.color.split(" ")[0]!.replace("bg-", "");
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const blend = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStage("blending"); timer.current = window.setTimeout(() => setStage("done"), reduce ? 300 : 2400);
  };
  const reset = () => { window.clearTimeout(timer.current); setStage("idle"); setAdded(false); };
  const locked = stage !== "idle";

  return <section className="blender-studio" data-liquid={liquid} data-flavor={flavorKey} aria-labelledby="blender-title">
    <div className="section-shell">
      <div className="mb-10 max-w-2xl"><p className="eyebrow">Try it yourself</p><h2 id="blender-title" className="section-title">Choose. Drop. Blend. Go.</h2><p className="mt-4 text-muted-foreground">Pick your stars and your liquid, then hit the switch. That's the whole routine.</p></div>
      <div className="grid gap-10 lg:grid-cols-[1fr_minmax(280px,380px)_1fr] lg:items-center">
        <div className="space-y-8">
          <fieldset disabled={locked}><legend className="mb-3 text-xs font-semibold uppercase tracking-widest">1 · Choose your stars</legend>
            <div className="grid grid-cols-2 gap-2">{lineup.map(f => <button key={f.slug} type="button" aria-pressed={slug === f.slug} onClick={() => setSlug(f.slug)} className={cn("blender-choice", slug === f.slug && "is-selected")}><span className={cn("mb-2 block h-2 w-8 rounded-full", f.color.split(" ")[0])} /><span className="block text-[10px] font-semibold tracking-widest text-muted-foreground">{f.type}</span><span className="font-semibold">{f.name}</span></button>)}</div>
          </fieldset>
          <fieldset disabled={locked}><legend className="mb-3 text-xs font-semibold uppercase tracking-widest">2 · Pick your liquid</legend>
            <div className="grid grid-cols-3 gap-2">{liquids.map(l => <button key={l.id} type="button" aria-pressed={liquid === l.id} onClick={() => setLiquid(l.id)} className={cn("blender-choice text-center", liquid === l.id && "is-selected")}><span className={cn("liquid-swatch mx-auto mb-2", l.swatch)} /><span className="block font-semibold">{l.name}</span><span className="hidden text-xs text-muted-foreground sm:block">{l.note}</span></button>)}</div>
          </fieldset>
        </div>

        <div className="flex flex-col items-center gap-6">
          <svg viewBox="0 0 220 360" className={cn("blender-svg w-full max-w-[300px]", stage === "blending" && "is-blending")} role="img" aria-label={stage === "done" ? `Finished ${flavor.name} smoothie blended with ${liq.name}` : `${flavor.name} stars with ${liq.name} in the blender`}>
            <defs>
              <clipPath id="jar-clip"><path d="M40 40 H180 L164 268 Q162 282 148 282 H72 Q58 282 56 268 Z" /></clipPath>
              <linearGradient id="glass" x1="0" x2="1"><stop offset="0" stopColor="var(--glass-edge)" /><stop offset=".18" stopColor="var(--glass-light)" /><stop offset=".6" stopColor="var(--glass-mid)" /><stop offset="1" stopColor="var(--glass-edge)" /></linearGradient>
              <linearGradient id="liquid-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--liquid-top)" /><stop offset="1" stopColor="var(--liquid-bottom)" /></linearGradient>
              <linearGradient id="smoothie-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--smoothie-top)" /><stop offset="1" stopColor="var(--smoothie-bottom)" /></linearGradient>
              <linearGradient id="base-fill" x1="0" x2="1"><stop offset="0" stopColor="var(--base-dark)" /><stop offset=".45" stopColor="var(--base-light)" /><stop offset="1" stopColor="var(--base-dark)" /></linearGradient>
            </defs>
            <ellipse cx="110" cy="348" rx="92" ry="9" className="blender-shadow" />
            <g className="blender-jar">
              <rect x="34" y="26" width="152" height="18" rx="6" className="blender-lid" />
              <rect x="92" y="14" width="36" height="16" rx="5" className="blender-lid" />
              <path d="M180 70 Q214 74 212 120 Q210 170 172 178" className="blender-handle" />
              <g clipPath="url(#jar-clip)">
                <rect x="30" y="30" width="160" height="260" fill="url(#glass)" />
                <g className={cn("blender-liquid", stage !== "idle" && "is-hidden")} key={liquid}><path className="liquid-wave" d="M0 190 Q30 182 60 190 T120 190 T180 190 T240 190 T300 190 V300 H0 Z" fill="url(#liquid-fill)" /><rect x="0" y="196" width="220" height="4" className="liquid-shine" /></g>
                <g className={cn("blender-smoothie", stage === "idle" && "is-hidden")}><path className="smoothie-wave" d="M0 92 Q30 84 60 92 T120 92 T180 92 T240 92 T300 92 V300 H0 Z" fill="url(#smoothie-fill)" />{stage === "done" && <g className="bubbles">{[[78, 130, 3], [132, 160, 2.2], [104, 210, 2.6], [146, 236, 1.8], [90, 248, 2]].map(([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} />)}</g>}</g>
                {stage === "idle" && <g key={slug}>{starSpots.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.r})`}><image href={pouchStars[slug]} data-blender-star={pouchStars[slug]} x={-24} y={-24} width={48} height={48} className="blender-star" style={{ animationDelay: `${i * 120}ms` }} /></g>)}</g>}
                {stage === "blending" && <g className="vortex"><ellipse cx="110" cy="190" rx="46" ry="10" /><ellipse cx="110" cy="220" rx="30" ry="7" /></g>}
                <rect x="52" y="40" width="10" height="230" rx="5" className="glass-glint" />
              </g>
              <path d="M40 40 H180 L164 268 Q162 282 148 282 H72 Q58 282 56 268 Z" className="blender-outline" />
              {[100, 140, 180, 220].map(y => <line key={y} x1="164" x2="174" y1={y} y2={y} className="blender-tick" />)}
              <path d="M96 268 L124 268 L118 256 L102 256 Z" className="blender-blade" />
            </g>
            <path d="M48 284 H172 L184 340 Q185 346 178 346 H42 Q35 346 36 340 Z" fill="url(#base-fill)" />
            <circle cx="110" cy="316" r="13" className={cn("blender-dial", stage === "blending" && "is-on")} />
          </svg>
          <div className="flex min-h-12 items-center">
            {stage === "idle" && <Button size="lg" onClick={blend} className="h-12 gap-3 px-8"><Power />Blend</Button>}
            {stage === "blending" && <p className="text-sm font-semibold tracking-widest" role="status">BLENDING…</p>}
            {stage === "done" && <Button variant="outline" onClick={reset} className="h-12 gap-2"><RotateCcw />Blend again</Button>}
          </div>
        </div>

        <div aria-live="polite">
          {stage === "done" ? <div className={cn("blend-result reveal-in", flavor.color)}>
            <p className="text-xs font-semibold uppercase tracking-widest opacity-80">{flavor.type}-Workout · blended with {liq.name}</p>
            <h3 className="mb-3 mt-2 font-display text-3xl">{flavor.name}</h3>
            <p className="mb-4 text-sm font-semibold">{flavor.fruits}</p>
            <p className="mb-6 text-sm opacity-90">{flavor.tags}</p>
            <Button variant="secondary" className="w-full justify-between" onClick={() => { add(flavor.slug, "10-pack"); setAdded(true); }}>{added ? <>Added to cart<Check /></> : <>Add {flavor.name} 10 Pack<Plus /></>}</Button>
          </div> : <ol className="space-y-4 text-sm text-muted-foreground"><li><strong className="text-foreground">{flavor.name}</strong> stars are in the jar.</li><li>Topped with <strong className="text-foreground">{liq.name.toLowerCase()}</strong>.</li><li>{stage === "blending" ? "Blending until smooth…" : "Hit Blend when you're ready."}</li></ol>}
        </div>
      </div>
    </div>
  </section>;
}
