import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { combos, findProduct, formatPrice } from "@/lib/products";
import { PouringPouch } from "@/components/PouringPouch";

export function ComboCards() {
  return <section id="combos" className="section-shell scroll-mt-24">
    <p className="eyebrow">Combos & plans</p><h2 className="section-title mb-10">Fuel before. Recover after.<br />One box.</h2>
    <div className="grid gap-5 md:grid-cols-2">{combos.map(c => { const p = findProduct(c.slug)!; return <Link key={c.slug} to="/products/$slug" params={{ slug: c.slug }} className="combo-card group">
      <div className="relative flex h-56 items-end justify-center">{p.images.map((src, i) => <PouringPouch key={src} src={src} alt="" className={`absolute h-52 w-auto object-contain transition-transform duration-500 ${i === 0 ? "-translate-x-16 -rotate-6 group-hover:-translate-x-20" : "translate-x-16 rotate-6 group-hover:translate-x-20"}`} />)}</div>
      <div className="mt-6 flex items-end justify-between gap-4"><div><h3 className="font-display text-3xl">{c.name}</h3><p className="mt-1 text-sm text-muted-foreground">From {formatPrice(p.options[0]!.price)} · plans available</p></div><ArrowUpRight className="h-6 w-6 transition group-hover:-translate-y-1 group-hover:translate-x-1" /></div>
    </Link>; })}</div>
  </section>;
}
