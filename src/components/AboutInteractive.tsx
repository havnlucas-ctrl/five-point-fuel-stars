import { useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { lineup } from "@/lib/products";

const flavorVar = (color: string) => `var(--${(color.split(" ")[0] ?? "bg-green").replace("bg-", "")})`;
const layout = [{ tilt: "-9deg", drop: "12px" }, { tilt: "-3deg", drop: "0px" }, { tilt: "3deg", drop: "0px" }, { tilt: "9deg", drop: "12px" }];

export function PackagingStack() {
  const [active, setActive] = useState(lineup[0]?.slug ?? "");
  const flavor = lineup.find(f => f.slug === active) ?? lineup[0];
  if (!flavor) return null;
  return <figure className="about-packaging" aria-label="The four Forma blends">
    <div className="about-stack">{lineup.map((f, i) => {
      const spot = layout[i % layout.length] ?? { tilt: "0deg", drop: "0px" };
      return <button key={f.slug} type="button" aria-pressed={f.slug === active} aria-label={`Show ${f.name}`} className={`about-stack-item ${f.slug === active ? "is-active" : ""}`}
        style={{ "--tilt": spot.tilt, "--drop": spot.drop, "--z": i + 1 } as CSSProperties}
        onClick={() => setActive(f.slug)} onMouseEnter={() => setActive(f.slug)} onFocus={() => setActive(f.slug)}>
        <img src={f.img} alt={`${f.name} package`} width={500} height={760} fetchPriority={i === 0 ? "high" : "auto"} />
      </button>;
    })}</div>
    <figcaption className="about-stack-callout" aria-live="polite" style={{ "--flavor": flavorVar(flavor.color) } as CSSProperties}>
      <p className="about-stack-type">{flavor.type}-Workout</p>
      <p className="about-stack-name">{flavor.name}</p>
      <p className="about-stack-tags">{flavor.tags}</p>
      <p className="about-stack-fruits">{flavor.fruits}</p>
    </figcaption>
  </figure>;
}

const moments = [
  { id: "PRE", title: "PRE: Energy & Performance", copy: "Refreshing, fruit-forward smoothies formulated with functional ingredients to support energy, hydration, and performance before you move." },
  { id: "POST", title: "POST: Protein & Recovery", copy: "Protein-rich blends made for replenishment and recovery after you move, so you come back ready for what's next." },
] as const;

export function MomentCards() {
  const [active, setActive] = useState<"PRE" | "POST">("PRE");
  return <div className="about-moments">{moments.map(m => {
    const open = active === m.id;
    return <div key={m.id} className={`about-moment about-moment-${m.id.toLowerCase()} ${open ? "is-open" : ""}`}>
      <button type="button" className="about-moment-toggle" aria-expanded={open} aria-controls={`moment-${m.id}`} onClick={() => setActive(m.id)}>
        <h3>{m.title}</h3><span className="about-moment-hint">{open ? "Showing blends" : "Tap to see the blends"}</span>
      </button>
      <p className="about-copy">{m.copy}</p>
      <ul id={`moment-${m.id}`} hidden={!open} className="about-moment-flavors">{lineup.filter(f => f.type === m.id).map(f => <li key={f.slug}>
        <Link to="/products/$slug" params={{ slug: f.slug }}><span className="about-moment-dot" style={{ background: flavorVar(f.color) }} />{f.name}<ArrowRight className="h-4 w-4" /></Link>
      </li>)}</ul>
    </div>;
  })}</div>;
}

const pillars = [
  { title: "Real fruits and vegetables", copy: "We bring real fruits and vegetables together with functional nutrition in thoughtfully developed recipes." },
  { title: "A purpose in every blend", copy: "Every blend has a purpose, whether it's a refreshing start before training or a protein-rich option after." },
  { title: "One convenient format", copy: "No separate powders to measure. No handful of ingredients to combine. Just one convenient format designed to make your routine simpler." },
  { title: "Frozen until you're ready", copy: "Keep your stars frozen until you're ready. Add water or milk, blend, and enjoy a smoothie without starting from scratch. Less time preparing. More time moving." },
];

export function QualityPillars() {
  return <Accordion type="single" collapsible defaultValue="pillar-0" className="about-pillars">{pillars.map((p, i) => <AccordionItem key={p.title} value={`pillar-${i}`}>
    <AccordionTrigger className="about-pillar-trigger"><span><span className="about-pillar-number">0{i + 1}</span>{p.title}</span></AccordionTrigger>
    <AccordionContent><p className="about-copy">{p.copy}</p></AccordionContent>
  </AccordionItem>)}</Accordion>;
}
