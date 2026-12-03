import { useState } from "react";
import { Check, Plus, RotateCcw, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { lineup } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

const liquids = [
  { name: "Cold Water", kcal: 0, protein: 0, note: "Lightest, most refreshing" },
  { name: "Almond Milk", kcal: 40, protein: 1, note: "Smooth and nutty" },
  { name: "Oat Milk", kcal: 120, protein: 3, note: "Creamy, extra carbs" },
  { name: "Coconut Water", kcal: 45, protein: 0, note: "Bonus electrolytes" },
];
const base = { PRE: { kcal: 150, protein: 2, carbs: 32 }, POST: { kcal: 230, protein: 25, carbs: 28 } } as const;

export function SmoothieBlender() {
  const [flavor, setFlavor] = useState<string | null>(null);
  const [liquid, setLiquid] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "blending" | "done">("idle");
  const [added, setAdded] = useState(false);
  const { add } = useCart();
  const f = lineup.find(x => x.name === flavor);
  const l = liquids.find(x => x.name === liquid);
  const b = f ? base[f.type as "PRE" | "POST"] : null;

  const blend = () => { setState("blending"); setTimeout(() => setState("done"), 1800); };
  const reset = () => { setFlavor(null); setLiquid(null); setState("idle"); setAdded(false); };

  return (
    <section className="border-y border-border">
      <div className="section-shell">
        <p className="eyebrow">Try it</p>
        <h2 className="section-title mb-10">Drop. Pour. Blend.</h2>
        <div className="grid gap-10 lg:grid-cols-[1fr_320px_1fr] lg:items-center">
          <div className="space-y-8">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest">1 · Choose your star</p>
              <div className="grid grid-cols-2 gap-2">
                {lineup.map(x => (
                  <button key={x.name} disabled={state !== "idle"} onClick={() => setFlavor(x.name)}
                    className={cn("rounded-md border p-3 text-left text-sm transition", flavor === x.name ? "border-foreground ring-2 ring-foreground" : "border-border hover:border-foreground/50")}>
                    <span className="block text-[10px] font-semibold tracking-widest text-muted-foreground">{x.type}</span>{x.name}
                  </button>))}
              </div>
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest">2 · Pick your liquid</p>
              <div className="grid grid-cols-2 gap-2">
                {liquids.map(x => (
                  <button key={x.name} disabled={state !== "idle"} onClick={() => setLiquid(x.name)}
                    className={cn("rounded-md border p-3 text-left text-sm transition", liquid === x.name ? "border-foreground ring-2 ring-foreground" : "border-border hover:border-foreground/50")}>
                    {x.name}<span className="block text-xs text-muted-foreground">{x.note}</span>
                  </button>))}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-5">
            <div className="relative h-72 w-48">
              <div className={cn("blender-jar absolute inset-x-0 top-0 h-60 overflow-hidden rounded-b-[2.5rem] rounded-t-md border-2 border-foreground/70 bg-muted/40", state === "blending" && "blender-shake")}>
                {l && <div className={cn("absolute inset-x-0 bottom-0 bg-secondary transition-all duration-700", state === "idle" ? "h-1/3 opacity-60" : "h-0")} />}
                {f && <div className={cn("absolute inset-x-0 bottom-0 transition-all duration-1000", f.color, state === "idle" ? "h-0" : "h-4/5", state === "blending" && "blender-swirl")} />}
                {f && state === "idle" && <img src={f.img} alt="" className="star-drop absolute left-1/2 top-6 w-24 -translate-x-1/2 object-contain" />}
                {state === "done" && <div className="absolute inset-x-6 top-10 h-3 rounded-full bg-background/40" />}
              </div>
              <div className="absolute inset-x-4 bottom-0 h-14 rounded-md bg-foreground" />
            </div>
            {state === "idle" && <Button size="lg" disabled={!f || !l} onClick={blend} className="gap-3"><Zap />Blend</Button>}
            {state === "blending" && <p className="text-sm font-semibold tracking-widest">BLENDING…</p>}
            {state === "done" && <Button variant="ghost" onClick={reset} className="gap-2"><RotateCcw />Blend another</Button>}
          </div>

          <div aria-live="polite">
            {state === "done" && f && l && b ? (
              <div className={cn("rounded-lg p-7 reveal-in", f.color)}>
                <p className="text-xs font-semibold uppercase tracking-widest opacity-75">{f.type} · with {l.name}</p>
                <h3 className="mb-5 font-display text-3xl">{f.name}</h3>
                <dl className="mb-6 grid grid-cols-3 gap-3 text-center">
                  {[["Calories", b.kcal + l.kcal], ["Protein", `${b.protein + l.protein}g`], ["Carbs", `${b.carbs}g`]].map(([k, v]) => (
                    <div key={k} className="rounded-md bg-background/15 p-3"><dd className="font-display text-2xl">{v}</dd><dt className="text-[10px] uppercase tracking-widest opacity-75">{k}</dt></div>))}
                </dl>
                <p className="mb-6 text-sm opacity-85">{f.tags}</p>
                <Button variant="secondary" className="w-full justify-between" onClick={() => { add(f.slug, "10-pack"); setAdded(true); }}>
                  {added ? <>Added to cart<Check /></> : <>Add {f.name} to cart<Plus /></>}
                </Button>
                <p className="mt-3 text-[10px] opacity-60">Nutrition values are illustrative estimates.</p>
              </div>
            ) : <p className="text-sm leading-relaxed text-muted-foreground">Pick a star and a liquid, then hit Blend to see your finished smoothie.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
