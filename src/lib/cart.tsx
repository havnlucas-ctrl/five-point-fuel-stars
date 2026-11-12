import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Cart = Record<string, number>;
const Ctx = createContext<{ items: Cart; add: (n: string) => void; remove: (n: string) => void; count: number } | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Cart>({});
  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem("forma-cart") || "{}")); } catch {}
  }, []);
  const save = (c: Cart) => { setItems(c); localStorage.setItem("forma-cart", JSON.stringify(c)); };
  const add = (n: string) => save({ ...items, [n]: (items[n] || 0) + 1 });
  const remove = (n: string) => { const c = { ...items }; const q = c[n] ?? 0; if (q > 1) c[n] = q - 1; else delete c[n]; save(c); };
  const count = Object.values(items).reduce((a, b) => a + b, 0);
  return <Ctx.Provider value={{ items, add, remove, count }}>{children}</Ctx.Provider>;
}
export function useCart() { const c = useContext(Ctx); if (!c) throw new Error("no cart"); return c; }
