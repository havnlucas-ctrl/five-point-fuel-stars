import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Plus, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { combos, findProduct, formatPrice, lineup, type PurchaseOption } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";
import { PouringPouch } from "@/components/PouringPouch";

export const Route = createFileRoute("/pricing")({
  head: () => ({ meta: [
    { title: "Pricing — Forma Frozen Smoothies" }, { name: "description", content: "Forma prices for individual flavors, PRE + POST combo packs and longer-term plans." },
    { property: "og:title", content: "Pricing — Forma" }, { property: "og:description", content: "Individual flavors, combo packs and longer-term plans." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: PricingPage,
});

function BuyCard({ slug, name, desc, images, options, flavorClass, extra }: { slug: string; name: string; desc: string; images: string[]; options: PurchaseOption[]; flavorClass?: string | undefined; extra?: string | undefined }) {
  const [optId, setOptId] = useState(options[0]!.id);
  const [added, setAdded] = useState(false);
  const { add } = useCart();
  const opt = options.find(o => o.id === optId) ?? options[0]!;
  return <article className="price-card">
    <Link to="/products/$slug" params={{ slug }} className={cn("price-card-art", flavorClass)} aria-label={`View ${name}`}>{images.map((src, i) => <PouringPouch key={src} src={src} alt={`${name} package`} className={cn("h-44 w-auto object-contain", images.length > 1 && (i === 0 ? "-mr-8 -rotate-6" : "-ml-8 rotate-6"))} />)}</Link>
    <div className="flex flex-1 flex-col p-6">
      <h3 className="font-display text-2xl">{name}</h3>
      {extra && <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{extra}</p>}
      <p className="mb-5 mt-3 text-sm leading-relaxed text-muted-foreground">{desc}</p>
      <div role="radiogroup" aria-label={`${name} size`} className="mb-5 grid grid-cols-2 gap-2">{options.map(o => <button key={o.id} type="button" role="radio" aria-checked={o.id === optId} onClick={() => { setOptId(o.id); setAdded(false); }} className={cn("blender-choice text-left", o.id === optId && "is-selected")}><span className="block text-sm font-semibold">{o.label}</span><span className="block text-xs text-muted-foreground">{o.detail}</span></button>)}</div>
      <div className="mt-auto flex items-center justify-between gap-4"><p className="font-display text-3xl" aria-live="polite">{formatPrice(opt.price)}</p><Button onClick={() => { add(slug, opt.id); setAdded(true); }} className="gap-2">{added ? <>Added<Check /></> : <>Add to cart<Plus /></>}</Button></div>
    </div>
  </article>;
}

function PricingPage() {
  const plans = combos.map(c => ({ c, opts: findProduct(c.slug)!.options.filter(o => o.kind === "plan") }));
  return <main>
    <section className="section-shell pb-6"><p className="eyebrow">Pricing</p><h1 className="font-display text-5xl leading-tight md:text-6xl">Simple prices.<br />Serious nutrition.</h1><p className="mt-5 max-w-xl text-muted-foreground">Choose a single flavor, pair PRE with POST in a combo, or stock up with a longer-term plan.</p></section>
    <section className="section-shell" aria-labelledby="p-flavors"><p className="eyebrow">01</p><h2 id="p-flavors" className="section-title mb-8">Individual Flavors</h2>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">{lineup.map(f => <BuyCard key={f.slug} slug={f.slug} name={f.name} desc={f.desc} images={[f.img]} options={f.options} flavorClass={f.color.split(" ")[0]} extra={`${f.type}-Workout`} />)}</div>
    </section>
    <section className="section-shell" aria-labelledby="p-combos"><p className="eyebrow">02</p><h2 id="p-combos" className="section-title mb-8">Combo Packs</h2>
      <div className="grid gap-5 md:grid-cols-2">{combos.map(c => { const p = findProduct(c.slug)!; const names = c.pair.map(s => lineup.find(l => l.slug === s)?.name).join(" + "); return <BuyCard key={c.slug} slug={c.slug} name={c.name} desc={c.desc} images={p.images} options={p.options.filter(o => o.kind === "one-time")} extra={`Includes ${names}`} />; })}</div>
    </section>
    <section className="section-shell" aria-labelledby="p-plans"><p className="eyebrow">03</p><h2 id="p-plans" className="section-title mb-8">Longer-Term Plans</h2>
      <div className="grid gap-5 md:grid-cols-2">{plans.flatMap(({ c, opts }) => opts.map(o => <PlanCard key={c.slug + o.id} slug={c.slug} combo={c.name} pair={c.pair.map(s => lineup.find(l => l.slug === s)?.name ?? "").join(" + ")} o={o} />))}</div>
    </section>
  </main>;
}

function PlanCard({ slug, combo, pair, o }: { slug: string; combo: string; pair: string; o: PurchaseOption }) {
  const [added, setAdded] = useState(false);
  const { add } = useCart();
  const stars = o.detail.replace(/\D/g, "");
  return <article className="plan-card">
    <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-widest opacity-80">{o.label}</p><h3 className="mt-2 font-display text-2xl">{combo}</h3><p className="mt-1 text-sm opacity-80">{pair}</p></div><Star className="h-6 w-6 shrink-0" /></div>
    <p className="my-6"><span className="font-display text-6xl">{stars}</span> <span className="text-sm font-semibold uppercase tracking-widest">stars included</span></p>
    <div className="flex items-center justify-between gap-4"><p className="font-display text-3xl">{formatPrice(o.price)}</p><Button variant="secondary" onClick={() => { add(slug, o.id); setAdded(true); }} className="gap-2">{added ? <>Added<Check /></> : <>Add to cart<Plus /></>}</Button></div>
  </article>;
}
