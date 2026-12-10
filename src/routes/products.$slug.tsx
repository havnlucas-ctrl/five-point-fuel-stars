import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { findProduct, formatPrice, lineup, combos, type PurchaseOption } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { PouringPouch } from "@/components/PouringPouch";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => { const p = findProduct(params.slug); if (!p) throw notFound(); return p; },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.name} — Forma Frozen Smoothies` : "Product — Forma";
    const desc = loaderData?.desc ?? "Forma frozen performance smoothie.";
    return { meta: [{ title }, { name: "description", content: desc }, { property: "og:title", content: title }, { property: "og:description", content: desc }, { property: "og:type", content: "product" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  notFoundComponent: () => <main className="section-shell"><h1 className="section-title mb-6">Product not found</h1><Button asChild><Link to="/products">Back to products</Link></Button></main>,
  component: ProductPage,
});

function OptionCard({ o, selected, onSelect }: { o: PurchaseOption; selected: boolean; onSelect: () => void }) {
  return <button type="button" role="radio" aria-checked={selected} onClick={onSelect} className={`option-card ${selected ? "is-selected" : ""} ${o.kind === "plan" ? "is-plan" : ""}`}>
    <span className="flex items-center justify-between gap-3"><span className="font-display text-lg">{o.label}</span><span className="option-dot">{selected && <Check className="h-3.5 w-3.5" />}</span></span>
    <span className="text-sm text-muted-foreground">{o.detail}</span>
    <span className="mt-3 font-display text-2xl">{formatPrice(o.price)}</span>
  </button>;
}

function ProductPage() {
  const product = Route.useLoaderData();
  const flavor = lineup.find(f => f.slug === product.slug);
  const combo = combos.find(c => c.slug === product.slug);
  const [optId, setOptId] = useState(product.options[0]!.id);
  const [qty, setQty] = useState(1);
  const { add } = useCart();
  const option = product.options.find(o => o.id === optId) ?? product.options[0]!;
  const oneTime = product.options.filter(o => o.kind === "one-time");
  const plans = product.options.filter(o => o.kind === "plan");
  const stage = flavor ? flavor.color.split(" ")[0] : "bg-green";
  const others = [...lineup.map(l => ({ slug: l.slug, name: l.name })), ...combos.map(c => ({ slug: c.slug, name: c.name }))].filter(p => p.slug !== product.slug);
  return <main key={product.slug} className="pdp-enter">
    <div className="site-container pt-8"><Button asChild variant="ghost" className="-ml-3"><Link to="/products"><ArrowLeft />Back to products</Link></Button></div>
    <section className="site-container grid gap-10 py-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-12">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className={`product-stage ${stage} ${combo ? "combo-stage" : ""}`}>
          <span className="product-watermark text-foreground" aria-hidden="true">{flavor?.type ?? "DUO"}</span>
          {product.images.map((src, i) => <PouringPouch key={src} src={src} alt={`${product.name} package ${i + 1}`} className={`product-image ${combo ? (i === 0 ? "combo-a" : "combo-b") : ""}`} />)}
        </div>
      </div>
      <div>
        <p className="eyebrow">{flavor ? `${flavor.type}-Workout` : "PRE + POST Combo"}</p>
        <h1 className="mb-4 font-display text-5xl leading-tight md:text-6xl">{product.name}</h1>
        <p className="mb-2 font-display text-3xl" aria-live="polite">{formatPrice(option.price)}</p>
        <p className="mb-6 text-sm text-muted-foreground">Selected: {option.label} · {option.detail}</p>
        {flavor && <p className="mb-3 text-sm font-semibold">{flavor.fruits}</p>}
        <p className="mb-8 max-w-lg leading-relaxed text-muted-foreground">{product.desc}</p>

        <p className="mb-3 text-xs font-semibold uppercase tracking-widest">{plans.length ? "One-time purchase" : "Choose your pack"}</p>
        <div role="radiogroup" aria-label="One-time purchase" className="mb-8 grid gap-3 sm:grid-cols-2">{oneTime.map(o => <OptionCard key={o.id} o={o} selected={o.id === optId} onSelect={() => setOptId(o.id)} />)}</div>
        {plans.length > 0 && <><p className="mb-3 text-xs font-semibold uppercase tracking-widest">Longer-term plans</p>
          <div role="radiogroup" aria-label="Longer-term plans" className="mb-8 grid gap-3 sm:grid-cols-2">{plans.map(o => <OptionCard key={o.id} o={o} selected={o.id === optId} onSelect={() => setOptId(o.id)} />)}</div></>}

        <div className="mb-8 flex flex-wrap items-center gap-3">
          <div className="flex items-center rounded-md border border-border"><Button variant="ghost" size="icon" aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))}><Minus /></Button><span className="w-10 text-center tabular-nums" aria-label="Quantity">{qty}</span><Button variant="ghost" size="icon" aria-label="Increase quantity" onClick={() => setQty(qty + 1)}><Plus /></Button></div>
          <Button size="lg" className="h-12 flex-1 justify-between px-6 sm:max-w-xs" onClick={() => { for (let i = 0; i < qty; i++) add(product.slug, option.id); }}><span>Add to cart · {formatPrice(option.price * qty)}</span><ShoppingBag /></Button>
        </div>

        {flavor && <div className="border-y border-border py-6"><p className="mb-3 text-xs font-semibold uppercase tracking-widest">Functional nutrition</p><ul className="grid gap-2 text-sm sm:grid-cols-2">{flavor.fx.map(x => <li key={x} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />{x}</li>)}</ul><p className="mt-5 text-sm font-semibold">{flavor.tags}</p></div>}
        {combo && <div className="grid gap-3 border-y border-border py-6 sm:grid-cols-2">{combo.pair.map(s => { const f = lineup.find(l => l.slug === s)!; return <Link key={s} to="/products/$slug" params={{ slug: s }} className="rounded-lg bg-muted p-4 transition hover:-translate-y-1"><p className="eyebrow mb-1">{f.type}</p><p className="font-display">{f.name}</p><p className="mt-1 text-xs text-muted-foreground">{f.fruits}</p></Link>; })}</div>}
      </div>
    </section>
    <section className="site-container border-t border-border py-10"><p className="eyebrow">Keep exploring</p><div className="flex flex-wrap gap-2">{others.map(o => <Button key={o.slug} asChild variant="outline"><Link to="/products/$slug" params={{ slug: o.slug }}>{o.name}</Link></Button>)}</div></section>
  </main>;
}
