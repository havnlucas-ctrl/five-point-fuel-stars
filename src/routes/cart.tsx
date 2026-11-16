import { createFileRoute, Link } from "@tanstack/react-router";
import { Page } from "@/components/Page";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { Plus, Minus, ArrowRight } from "lucide-react";
import { lineup } from "@/lib/products";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [
    { title: "Your Cart — Forma" }, { name: "description", content: "Review the Forma smoothies in your cart." },
    { property: "og:title", content: "Your Cart — Forma" }, { property: "og:description", content: "Review the Forma smoothies in your cart." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: CartPage,
});

function CartPage() {
  const { items, add, remove, count } = useCart();
  const entries = Object.entries(items);
  return (
    <Page title="Your Cart">
      {entries.length === 0 ? (
        <p>Your cart is empty. <Link to="/" className="underline">Browse the lineup</Link>.</p>
      ) : (
        <>
          {entries.map(([n, q]) => (
            <div key={n} className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
              <div className="flex min-w-0 items-center gap-4"><img src={lineup.find(f => f.name === n)?.img} alt={n} width={80} height={80} className="h-20 w-20 rounded-md bg-muted object-contain" /><span className="font-display text-lg">{n}</span></div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="icon" aria-label={`Remove one ${n}`} onClick={() => remove(n)}><Minus /></Button>
                <span className="w-6 text-center tabular-nums">{q}</span>
                <Button variant="outline" size="icon" aria-label={`Add one ${n}`} onClick={() => add(n)}><Plus /></Button>
              </div>
            </div>
          ))}
          <p className="font-semibold">{count} item(s)</p>
          <p className="text-sm text-muted-foreground">Online checkout is coming soon.</p><Button asChild variant="outline" className="h-12"><Link to="/shop">Continue shopping<ArrowRight /></Link></Button>
        </>
      )}
    </Page>
  );
}
