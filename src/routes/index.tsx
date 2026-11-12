import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import greenImg from "@/assets/forma-green-power.png.asset.json";
import berryImg from "@/assets/forma-berry-boost.png.asset.json";
import goldImg from "@/assets/forma-golden-recovery.png.asset.json";
import cocoaImg from "@/assets/forma-chocolate-repair.png.asset.json";
import hero from "@/assets/hero-stars.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Forma — Take Shape | Frozen Performance Smoothies" },
      { name: "description", content: "Pre-blended frozen smoothie stars for fuel before and recovery after. Just add liquid, blend, go." },
      { property: "og:title", content: "Forma — Take Shape" },
      { property: "og:description", content: "Frozen performance smoothies for fuel + recovery." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const Star = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M12 1.5l3.1 6.9 7.4.7-5.6 5 1.6 7.4L12 17.7l-6.5 3.8 1.6-7.4-5.6-5 7.4-.7z" />
  </svg>
);

const PRE_FX = ["Caffeine", "Beta-alanine", "Sodium + potassium electrolytes", "Citrulline", "Real-fruit carbohydrates", "L-theanine"];
const POST_FX = ["25 g whey isolate protein", "Organic-fruit fiber", "Sodium + potassium electrolytes", "Magnesium"];

const lineup = [
  { name: "Green Power", img: greenImg.url, type: "PRE", color: "bg-green text-foreground", fruits: "Green Apple • Pineapple • Kiwi • Lime • Spinach", desc: "Crisp and refreshing, led by green apple, softened by pineapple sweetness, with kiwi for depth and a clean lime finish.", fx: PRE_FX, tags: "Energy • Hydration • Performance" },
  { name: "Berry Boost", img: berryImg.url, type: "PRE", color: "bg-berry text-background", fruits: "Strawberry • Raspberry • Blueberry • Blackberry", desc: "Strawberry-forward and familiar. Raspberry brightens, blueberry deepens, blackberry bites. Same PRE system as Green Power — choose by flavor, not intensity.", fx: PRE_FX, tags: "Energy • Hydration • Performance" },
  { name: "Golden Recovery", img: goldImg.url, type: "POST", color: "bg-gold text-foreground", fruits: "Peach • Mango • Pineapple • Orange", desc: "Smooth and peach-forward, with mango for body, pineapple for brightness, and orange for a fresh citrus finish.", fx: POST_FX, tags: "Protein • Replenishment • Recovery" },
  { name: "Chocolate Repair", img: cocoaImg.url, type: "POST", color: "bg-cocoa text-background", fruits: "Cocoa • Sweet Dark Cherry • Vanilla", desc: "Rich chocolate leads, sweet dark cherry emerges underneath, and a touch of vanilla smooths the finish.", fx: POST_FX, tags: "Protein • Replenishment • Recovery" },
];

const points = ["Fuel", "Performance", "Recovery", "Vitality", "Ease"];

function Index() {
  const { add } = useCart();
  return (
    <main className="font-sans">

      <section className="grid border-b border-foreground md:grid-cols-2">
        <div className="flex flex-col justify-between gap-10 p-6 md:p-12">
          <p className="text-sm text-muted-foreground">for·ma /ˈfɔr.mə/ <em>noun</em> — form, shape, figure.</p>
          <h1 className="font-display text-7xl leading-[0.85] tracking-tight md:text-9xl">Take<br />Shape.</h1>
          <p className="max-w-sm text-xl">Frozen performance smoothies for fuel + recovery.</p>
        </div>
        <img src={hero} alt="Frozen star-shaped Forma smoothies" width={1600} height={1008} className="h-full w-full object-cover" />
      </section>

      <section id="company" className="grid gap-10 border-b border-foreground p-6 md:grid-cols-3 md:p-12">
        <h2 className="font-display text-4xl">Our Company</h2>
        <div className="space-y-4 text-lg md:col-span-2">
          <p>Forma makes pre-blended frozen smoothie stars designed around the two sides of performance: <strong>fuel before</strong> and <strong>recovery after</strong>.</p>
          <p>Each five-point star combines real fruits and vegetables with functional nutrition blended throughout. Just add water or milk, blend, and go — no powders to measure, produce to prep, or separate supplement routine.</p>
          <div className="grid gap-4 pt-4 sm:grid-cols-2">
            <div className="border border-foreground p-5"><p className="font-display text-2xl">PRE</p><p className="text-base text-muted-foreground">Lighter and refreshing. Energy, hydration, performance.</p></div>
            <div className="border border-foreground bg-foreground p-5 text-background"><p className="font-display text-2xl">POST</p><p className="text-base opacity-80">Richer and substantial. Protein, replenishment, recovery.</p></div>
          </div>
        </div>
      </section>

      <Lineup onAdd={add} />

      <section className="grid gap-10 border-b border-foreground p-6 md:grid-cols-3 md:p-12">
        <h2 className="font-display text-4xl">Why Forma</h2>
        <div className="space-y-4 text-lg md:col-span-2">
          <p>One simple frozen format. Two clear use cases: PRE and POST.</p>
          <p>Both PRE flavors share one functional formula, so you choose on taste without sacrificing performance. Both POST flavors deliver 25 grams of whey isolate protein with organic fruit fiber, carbohydrates, electrolytes, and recovery nutrients.</p>
          <p className="text-muted-foreground">Built for athletes, gym-goers, college students, and anyone who wants dependable performance nutrition without making a smoothie from scratch.</p>
        </div>
      </section>

      <section id="points" className="bg-foreground p-6 text-background md:p-12">
        <h2 className="font-display text-4xl">The Five Points of Forma</h2>
        <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-5">
          {points.map((p, i) => (
            <div key={p} className="border-t border-background pt-4">
              <span className="text-sm opacity-60">0{i + 1}</span>
              <p className="font-display text-3xl">{p}</p>
            </div>
          ))}
        </div>
        <p className="mt-12 max-w-2xl text-lg opacity-80">Forma is a frozen performance nutrition system built to make better nutrition simpler, more convenient, and easier to fit into everyday life.</p>
      </section>

      <footer className="flex justify-between px-6 py-6 text-sm">
        <span className="font-display">FORMA</span><span>Take Shape.</span>
      </footer>
    </main>
  );
}

function Lineup({ onAdd }: { onAdd: (name: string) => void }) {
  const [type, setType] = useState<"PRE" | "POST">("PRE");
  const flavors = lineup.filter((f) => f.type === type);
  const [sel, setSel] = useState(lineup[0].name);
  const f = flavors.find((x) => x.name === sel) ?? flavors[0];
  return (
    <section id="lineup" className="border-b border-foreground">
      <div className="flex flex-wrap items-end justify-between gap-6 p-6 md:px-12 md:pt-12">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Choose your moment</p>
          <h2 className="font-display text-4xl md:text-5xl">The Lineup</h2>
        </div>
        <div role="tablist" className="flex border border-foreground">
          {(["PRE", "POST"] as const).map((t) => (
            <button key={t} role="tab" aria-selected={type === t}
              onClick={() => { setType(t); setSel(lineup.find((x) => x.type === t)!.name); }}
              className={`px-6 py-3 font-display text-sm tracking-widest transition ${type === t ? "bg-foreground text-background" : "hover:bg-muted"}`}>
              {t}-WORKOUT
            </button>
          ))}
        </div>
      </div>
      <div className="flex gap-3 px-6 pb-6 md:px-12">
        {flavors.map((x) => (
          <button key={x.name} onClick={() => setSel(x.name)} aria-pressed={x.name === f.name}
            className={`flex items-center gap-3 border px-4 py-2 text-sm font-semibold uppercase tracking-wide transition ${x.name === f.name ? `${x.color} border-foreground` : "border-foreground/30 hover:border-foreground"}`}>
            <img src={x.img} alt="" className="h-8 w-8 object-contain" />{x.name}
          </button>
        ))}
      </div>
      <div className={`${f.color} grid items-center gap-8 border-t border-foreground p-6 md:grid-cols-2 md:p-12`}>
        <div className="flex justify-center">
          <img key={f.name} src={f.img} alt={`${f.name} ${f.type.toLowerCase()}-workout package with fruit and smoothie stars`} className="max-h-[440px] w-auto animate-in fade-in zoom-in-95 duration-500 drop-shadow-2xl" />
        </div>
        <div className="flex flex-col gap-5">
          <span className="self-start border border-current px-3 py-1 text-xs font-semibold tracking-widest">{f.type}-WORKOUT</span>
          <h3 className="font-display text-5xl leading-none md:text-6xl">{f.name}</h3>
          <p className="font-semibold uppercase tracking-wide">{f.fruits}</p>
          <p className="text-lg opacity-90">{f.desc}</p>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest opacity-70">Functional nutrition</p>
            <ul className="flex flex-wrap gap-2 text-sm">
              {f.fx.map((x) => <li key={x} className="border border-current px-2 py-0.5">{x}</li>)}
            </ul>
          </div>
          <p className="font-display text-sm tracking-widest">{f.tags}</p>
          <button onClick={() => onAdd(f.name)} className="self-start border-2 border-current px-6 py-3 font-semibold uppercase tracking-widest transition hover:opacity-80">Add to cart</button>
        </div>
      </div>
    </section>
  );
}
