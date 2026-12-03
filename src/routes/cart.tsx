import { createFileRoute, Link } from "@tanstack/react-router";
import { Page } from "@/components/Page";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { Plus, Minus, ArrowRight, Trash2 } from "lucide-react";
import { resolveLine, formatPrice } from "@/lib/products";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [
    { title: "Your Cart — Forma" }, { name: "description", content: "Review the Forma smoothies in your cart." },
    { property: "og:title", content: "Your Cart — Forma" }, { property: "og:description", content: "Review the Forma smoothies in your cart." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: CartPage,
});

function CartPage() {
  const { items, increment, decrement, removeLine, count, subtotal } = useCart();
  const entries = Object.entries(items).flatMap(([id, q]) => { const l = resolveLine(id); return l ? [{ id, q, ...l }] : []; });
  return (
    <Page title="Your Cart">
      {entries.length === 0 ? (
        <p>Your cart is empty. <Link to="/products" className="underline">Browse the lineup</Link>.</p>
      ) : (
        <>
          {entries.map(({ id, q, product, option }) => (
            <div key={id} className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
              <div className="flex min-w-0 items-center gap-4"><img src={product.images[0]} alt={product.name} width={80} height={80} className="h-20 w-20 rounded-md bg-muted object-contain" /><div><p className="font-display text-lg">{product.name}</p><p className="text-sm text-muted-foreground">{option.label} · {formatPrice(option.price)}</p></div></div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="icon" aria-label={`Remove one ${product.name}`} onClick={() => decrement(id)}><Minus /></Button>
                <span className="w-6 text-center tabular-nums">{q}</span>
                <Button variant="outline" size="icon" aria-label={`Add one ${product.name}`} onClick={() => increment(id)}><Plus /></Button>
                <span className="w-24 text-right font-semibold tabular-nums">{formatPrice(option.price * q)}</span>
                <Button variant="ghost" size="icon" aria-label={`Remove ${product.name}`} onClick={() => removeLine(id)}><Trash2 /></Button>
              </div>
            </div>
          ))}
          <div className="flex justify-between font-semibold"><span>{count} item(s)</span><span>Subtotal {formatPrice(subtotal)}</span></div>
          <Button size="lg" className="h-12 w-full" disabled>Checkout — payments not connected yet</Button>
          <Button asChild variant="outline" className="h-12"><Link to="/products">Continue shopping<ArrowRight /></Link></Button>
        </>
      )}
    </Page>
  );
}
