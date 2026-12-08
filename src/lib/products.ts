import greenImg from "@/assets/forma-green-power-pouch-clean.png.asset.json";
import berryImg from "@/assets/forma-berry-boost-pouch-clean.png.asset.json";
import goldImg from "@/assets/forma-golden-recovery-pouch-clean.png.asset.json";
import cocoaImg from "@/assets/forma-chocolate-repair-pouch-clean.png.asset.json";

const PRE_FX = ["Caffeine", "Beta-alanine", "Sodium + potassium electrolytes", "Citrulline", "Real-fruit carbohydrates", "L-theanine"];
const POST_FX = ["25 g whey isolate protein", "Organic-fruit fiber", "Sodium + potassium electrolytes", "Magnesium"];

export type PurchaseOption = { id: string; label: string; price: number; detail: string; kind: "one-time" | "subscription" };

const packs = (ten: number, twentyFour: number): PurchaseOption[] => [
  { id: "10-pack", label: "10 Pack", price: ten, detail: "10 smoothie stars", kind: "one-time" },
  { id: "24-pack", label: "24 Pack", price: twentyFour, detail: "24 smoothie stars", kind: "one-time" },
];
const comboOptions: PurchaseOption[] = [
  { id: "24-combo", label: "24 Combo", price: 104.99, detail: "24 smoothie stars", kind: "one-time" },
  { id: "36-combo", label: "36 Combo", price: 154.99, detail: "36 smoothie stars", kind: "one-time" },
  { id: "6-month", label: "6-Month Plan", price: 800, detail: "208 smoothie stars", kind: "subscription" },
  { id: "12-month", label: "12-Month Plan", price: 1500, detail: "416 smoothie stars", kind: "subscription" },
];

export const lineup = [
  { slug: "green-power", name: "Green Power", img: greenImg.url, type: "PRE", color: "bg-green text-foreground", fruits: "Green Apple • Pineapple • Kiwi • Lime • Spinach", desc: "Crisp and refreshing, led by green apple, softened by pineapple sweetness, with kiwi for depth and a clean lime finish.", fx: PRE_FX, tags: "Energy • Hydration • Performance", options: packs(49.99, 99.99) },
  { slug: "berry-boost", name: "Berry Boost", img: berryImg.url, type: "PRE", color: "bg-berry text-background", fruits: "Strawberry • Raspberry • Blueberry • Blackberry", desc: "Strawberry-forward and familiar. Raspberry brightens, blueberry deepens, blackberry bites. Same PRE system as Green Power — choose by flavor, not intensity.", fx: PRE_FX, tags: "Energy • Hydration • Performance", options: packs(49.99, 99.99) },
  { slug: "golden-recovery", name: "Golden Recovery", img: goldImg.url, type: "POST", color: "bg-gold text-foreground", fruits: "Peach • Mango • Pineapple • Orange", desc: "Smooth and peach-forward, with mango for body, pineapple for brightness, and orange for a fresh citrus finish.", fx: POST_FX, tags: "Protein • Replenishment • Recovery", options: packs(54.99, 109.99) },
  { slug: "chocolate-repair", name: "Chocolate Repair", img: cocoaImg.url, type: "POST", color: "bg-cocoa text-background", fruits: "Cocoa • Sweet Dark Cherry • Vanilla", desc: "Rich chocolate leads, sweet dark cherry emerges underneath, and a touch of vanilla smooths the finish.", fx: POST_FX, tags: "Protein • Replenishment • Recovery", options: packs(54.99, 109.99) },
];

export const combos = [
  { slug: "green-and-gold", name: "Green & Gold", pair: ["green-power", "golden-recovery"], desc: "Green Power to fuel before, Golden Recovery to rebuild after. A complete PRE + POST routine in one box.", options: comboOptions },
  { slug: "berry-and-choc", name: "Berry & Choc", pair: ["berry-boost", "chocolate-repair"], desc: "Berry Boost to fuel before, Chocolate Repair to rebuild after. A complete PRE + POST routine in one box.", options: comboOptions },
];

export type Product = { slug: string; name: string; desc: string; options: PurchaseOption[]; images: string[]; kind: "single" | "combo" };

export const catalog: Product[] = [
  ...lineup.map(p => ({ slug: p.slug, name: p.name, desc: p.desc, options: p.options, images: [p.img], kind: "single" as const })),
  ...combos.map(c => ({ slug: c.slug, name: c.name, desc: c.desc, options: c.options, images: c.pair.map(s => lineup.find(p => p.slug === s)?.img ?? ""), kind: "combo" as const })),
];

export const findProduct = (slug: string) => catalog.find(p => p.slug === slug);
export const lineId = (slug: string, optionId: string) => `${slug}:${optionId}`;

export function resolveLine(id: string) {
  const [slug = "", optionId = ""] = id.split(":");
  const product = findProduct(slug);
  const option = product?.options.find(o => o.id === optionId);
  return product && option ? { product, option } : null;
}

export function cartSubtotal(items: Record<string, number>) {
  return Math.round(Object.entries(items).reduce((sum, [id, qty]) => sum + (resolveLine(id)?.option.price ?? 0) * qty, 0) * 100) / 100;
}

export const formatPrice = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
