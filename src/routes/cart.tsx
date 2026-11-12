import { createFileRoute, Link } from "@tanstack/react-router";
import { Page } from "@/components/Page";
import { useCart } from "@/lib/cart";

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
            <div key={n} className="flex items-center justify-between border-t border-foreground pt-4">
              <span className="font-display text-2xl">{n}</span>
              <div className="flex items-center gap-3">
                <button onClick={() => remove(n)} className="h-8 w-8 border border-foreground">−</button>
                <span>{q}</span>
                <button onClick={() => add(n)} className="h-8 w-8 border border-foreground">+</button>
              </div>
            </div>
          ))}
          <p className="font-semibold">{count} item(s)</p>
          <button onClick={() => alert("Checkout is coming soon.")} className="bg-foreground px-6 py-3 font-semibold uppercase text-background">Checkout</button>
        </>
      )}
    </Page>
  );
}
