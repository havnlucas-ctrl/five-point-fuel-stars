import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { cartSubtotal, lineId, resolveLine } from "@/lib/products";

type Cart = Record<string, number>;
type CartCtx = { items: Cart; add: (slug: string, optionId: string) => void; increment: (id: string) => void; decrement: (id: string) => void; removeLine: (id: string) => void; count: number; subtotal: number };
const Ctx = createContext<CartCtx | null>(null);
const KEY = "forma-cart-v2";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Cart>({});
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "{}") as Cart;
      setItems(Object.fromEntries(Object.entries(saved).filter(([id, q]) => resolveLine(id) && q > 0)));
    } catch { /* ignore broken storage */ }
  }, []);
  const save = (c: Cart) => { setItems(c); localStorage.setItem(KEY, JSON.stringify(c)); };
  const increment = (id: string) => save({ ...items, [id]: (items[id] ?? 0) + 1 });
  const decrement = (id: string) => { const c = { ...items }; const q = c[id] ?? 0; if (q > 1) c[id] = q - 1; else delete c[id]; save(c); };
  const removeLine = (id: string) => { const c = { ...items }; delete c[id]; save(c); };
  const add = (slug: string, optionId: string) => {
    const id = lineId(slug, optionId); const line = resolveLine(id); if (!line) return;
    increment(id);
    toast.success(`${line.product.name} added to cart`, { description: `${line.option.label} · ${line.option.price.toLocaleString("en-US", { style: "currency", currency: "USD" })}`, action: { label: "View cart", onClick: () => { window.location.href = "/cart"; } } });
  };
  const count = Object.values(items).reduce((a, b) => a + b, 0);
  return <Ctx.Provider value={{ items, add, increment, decrement, removeLine, count, subtotal: cartSubtotal(items) }}>{children}</Ctx.Provider>;
}
export function useCart() { const c = useContext(Ctx); if (!c) throw new Error("no cart"); return c; }
