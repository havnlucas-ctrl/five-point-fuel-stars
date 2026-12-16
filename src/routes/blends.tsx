import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Plus, Star } from "lucide-react";
import { combos, findProduct, formatPrice, lineup, type PurchaseOption } from "@/lib/products";
import { PurchaseButton } from "@/components/PurchaseButton";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { PouringPouch } from "@/components/PouringPouch";
import { BlendHelper } from "@/components/BlendHelper";

export const Route = createFileRoute("/blends")({
  head: () => ({ meta: [
    { title: "Blends — Forma Frozen Smoothies" }, { name: "description", content: "Explore Forma’s individual flavors, PRE + POST combo packs and longer-term plans." },
    { property: "og:title", content: "Blends — Forma" }, { property: "og:description", content: "Individual flavors, combo packs and longer-term plans." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: BlendsPage,
});

function BuyCard({ slug, name, desc, images, options, flavorClass, extra, details }: { slug: string; name: string; desc: string; images: string[]; options: PurchaseOption[]; flavorClass?: string | undefined; extra?: string | undefined; details?: boolean }) {
  const [optId, setOptId] = useState(options[0]?.id ?? "");
  const opt = options.find(o => o.id === optId) ?? options[0];
  if (!opt) return null;
  return <article className="price-card">
    <Link to="/products/$slug" params={{ slug }} className={cn("price-card-art", flavorClass)} aria-label={`View ${name}`}>{images.map((src, i) => <PouringPouch key={src} src={src} alt={`${name} package`} className={cn("h-44 w-auto object-contain", images.length > 1 && (i === 0 ? "-mr-8 -rotate-6" : "-ml-8 rotate-6"))} />)}</Link>
    <div className="flex flex-1 flex-col p-6">
      <h3 className="font-display text-2xl">{name}</h3>
      {extra && <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{extra}</p>}
      <p className={cn("mt-3 text-sm leading-relaxed text-muted-foreground", details ? "mb-4" : "mb-5")}>{desc}</p>
      {details && <Button asChild variant="outline" className="mb-5 w-full justify-between"><Link to="/products/$slug" params={{ slug }} aria-label={`View full details for ${name}`}>View Full Details<ArrowRight /></Link></Button>}
      <div role="radiogroup" aria-label={`${name} size`} className="mb-5 grid grid-cols-2 gap-2">{options.map(o => <Button variant="outline" key={o.id} type="button" role="radio" aria-checked={o.id === optId} onClick={() => { setOptId(o.id); }} className={cn("blender-choice text-left", o.id === optId && "is-selected")}><span className="block text-sm font-semibold">{o.label}</span><span className="block text-xs text-muted-foreground">{o.detail}</span></Button>)}</div>
      <div className="mt-auto flex items-center justify-between gap-4"><p className="font-display text-3xl" aria-live="polite">{formatPrice(opt.price)}</p><PurchaseButton slug={slug} optionId={opt.id} className="gap-2">Add to cart<Plus /></PurchaseButton></div>
    </div>
  </article>;
}

function BlendsPage() {
  const plans = combos.map(c => ({ c, opts: findProduct(c.slug)?.options.filter(o => o.kind === "plan") ?? [] }));
  return <main className="blends-page">
    <section className="section-shell blends-intro pb-6"><div><p className="eyebrow">Blends</p><h1 className="font-display text-5xl leading-tight md:text-6xl">Our products. Small stars. Big purpose.</h1><p className="mt-5 max-w-xl text-muted-foreground">Choose a single flavor, pair PRE with POST in a combo, or stock up with a longer-term plan.</p></div><div className="blend-helper-intro"><p>Not sure where to start?</p><BlendHelper /><span>Get a quick answer and a link to the right blend.</span></div></section>
    <section className="section-shell" aria-labelledby="p-flavors"><p className="eyebrow">01</p><h2 id="p-flavors" className="section-title mb-8">Individual Flavors</h2>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">{lineup.map(f => <BuyCard key={f.slug} slug={f.slug} name={f.name} desc={f.desc} images={[f.img]} options={f.options} flavorClass={f.color.split(" ")[0]} extra={`${f.type}-Workout`} details />)}</div>
    </section>
    <section className="section-shell" aria-labelledby="p-combos"><p className="eyebrow">02</p><h2 id="p-combos" className="section-title mb-8">Combo Packs</h2>
      <div className="grid gap-5 md:grid-cols-2">{combos.map(c => { const p = findProduct(c.slug); if (!p) return null; const names = c.pair.map(s => lineup.find(l => l.slug === s)?.name).join(" + "); return <BuyCard key={c.slug} slug={c.slug} name={c.name} desc={c.desc} images={p.images} options={p.options.filter(o => o.kind === "one-time")} extra={`Includes ${names}`} />; })}</div>
    </section>
    <section className="section-shell" aria-labelledby="p-plans"><p className="eyebrow">03</p><h2 id="p-plans" className="section-title mb-8">Longer-Term Plans</h2>
      <div className="grid gap-5 md:grid-cols-2">{plans.flatMap(({ c, opts }) => opts.map(o => <PlanCard key={c.slug + o.id} slug={c.slug} combo={c.name} pair={c.pair.map(s => lineup.find(l => l.slug === s)?.name ?? "").join(" + ")} o={o} />))}</div>
    </section>
    <p className="site-container pb-12 text-sm leading-relaxed text-muted-foreground">Forma is an educational student business concept, not a product available for purchase. All recipes, nutrition details, ingredient claims, and health benefits are conceptual and have not been independently verified.</p>
  </main>;
}

function PlanCard({ slug, combo, pair, o }: { slug: string; combo: string; pair: string; o: PurchaseOption }) {
  const stars = o.detail.replace(/\D/g, "");
  return <article className="plan-card">
    <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-widest opacity-80">{o.label}</p><h3 className="mt-2 font-display text-2xl">{combo}</h3><p className="mt-1 text-sm opacity-80">{pair}</p></div><Star className="h-6 w-6 shrink-0" /></div>
    <p className="my-6"><span className="font-display text-6xl">{stars}</span> <span className="text-sm font-semibold uppercase tracking-widest">stars included</span></p>
    <div className="flex items-center justify-between gap-4"><p className="font-display text-3xl">{formatPrice(o.price)}</p><PurchaseButton slug={slug} optionId={o.id} variant="secondary" className="gap-2">Add to cart<Plus /></PurchaseButton></div>
  </article>;
}
