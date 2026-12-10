import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Plus, Zap, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { lineup } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { PouringPouch } from "@/components/PouringPouch";

export function Lineup({ initialType = "PRE" }: { initialType?: "PRE" | "POST" }) {
  const [type, setType] = useState<"PRE" | "POST">(initialType);
  useEffect(() => { setType(initialType); }, [initialType]);
  const [selected, setSelected] = useState("Green Power");
  const [added, setAdded] = useState<string | null>(null);
  const { add } = useCart();
  const flavors = lineup.filter(f => f.type === type);
  const flavor = flavors.find(f => f.name === selected) ?? flavors[0];
  if (!flavor) return null;
  return (
    <section id="lineup" data-flavor={flavor.color.split(" ")[0]!.replace("bg-", "")} className="flavor-band scroll-mt-24"><div className="section-shell relative">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div><p className="eyebrow">Real ingredients. Purposeful nutrition.</p><h2 className="section-title">Find your Forma.</h2></div>
        <div role="tablist" aria-label="Workout moment" className="flex rounded-lg bg-muted p-1.5">
          {(["PRE", "POST"] as const).map(t => <Button key={t} role="tab" aria-selected={type === t} aria-controls="flavor-panel" id={`tab-${t}`} variant="ghost" className={`h-12 px-5 ${type === t ? "bg-card text-foreground shadow-sm hover:bg-card" : "text-muted-foreground"}`} onClick={() => { setType(t); setSelected(lineup.find(f => f.type === t)?.name ?? ""); setAdded(null); }}>{t === "PRE" ? <Zap /> : <Dumbbell />}{t}-Workout</Button>)}
        </div>
      </div>
      <div className="mb-7 flex flex-wrap gap-3" aria-label="Flavors">
        {flavors.map(f => <Button key={f.name} variant="outline" aria-pressed={flavor.name === f.name} className={`h-12 px-5 ${flavor.name === f.name ? "border-foreground bg-foreground text-background hover:bg-foreground hover:text-background" : "border-border bg-background"}`} onClick={() => { setSelected(f.name); setAdded(null); }}><span className={`h-2.5 w-2.5 rounded-full ${f.color.split(" ")[0]}`} />{f.name}{flavor.name === f.name && <Check />}</Button>)}
      </div>
      <div id="flavor-panel" role="tabpanel" aria-labelledby={`tab-${type}`} className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div className={`product-stage ${flavor.color.split(" ")[0]}`}>
          <span className="absolute left-6 top-6 text-xs font-semibold uppercase tracking-widest text-stage-foreground">Frozen. Blended. Ready.</span>
          <span className="product-watermark text-stage-foreground" aria-hidden="true">{type}</span>
          <PouringPouch key={flavor.name} src={flavor.img} alt={`${flavor.name} ${type.toLowerCase()}-workout package, ingredients and smoothie stars`} className="product-image" pour />
        </div>
        <div key={flavor.name} className="flavor-details flex flex-col justify-center py-2">
          <p className="eyebrow">{type === "PRE" ? "Fuel before. Go further." : "Recover after. Come back stronger."}</p>
          <h3 className="mb-4 font-display text-4xl leading-tight md:text-5xl">{flavor.name}</h3>
          <p className="mb-5 text-sm font-semibold leading-relaxed">{flavor.fruits}</p>
          <p className="mb-6 max-w-lg text-base leading-relaxed text-muted-foreground">{flavor.desc}</p>
          <Link to="/products/$slug" params={{ slug: flavor.slug }} className="mb-6 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">View full details<ArrowRight className="h-4 w-4" /></Link>
          <div className="border-y border-border py-5"><p className="mb-3 text-xs font-semibold uppercase tracking-widest">Functional nutrition</p><ul className="grid gap-x-4 gap-y-2 text-sm sm:grid-cols-2">{flavor.fx.map(x => <li key={x} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />{x}</li>)}</ul></div>
          <p className="my-5 text-sm font-semibold">{flavor.tags}</p>
          <Button size="lg" className="h-13 w-full justify-between px-6 sm:max-w-xs" onClick={() => { add(flavor.slug, "10-pack"); setAdded(flavor.name); }}>{added === flavor.name ? <><span>Added to cart</span><Check /></> : <><span>Add to cart</span><Plus /></>}</Button>
          <span role="status" className="sr-only">{added ? `${added} added to cart` : ""}</span>
        </div>
      </div>
      <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">One frozen format. Your choice of fuel or recovery.<ArrowRight className="h-4 w-4" /></p>
    </div></section>
  );
}