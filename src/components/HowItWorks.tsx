import { Snowflake, Droplets, Blend, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const steps = [
  { icon: Snowflake, title: "Pick your stars.", description: "Choose PRE for fuel before or POST for recovery after. Keep your smoothie stars frozen." },
  { icon: Droplets, title: "Add your liquid.", description: "Drop your frozen stars into a blender with fruit juice, milk or water. No produce to prep. No powders to measure." },
  { icon: Blend, title: "Blend. Take shape.", description: "Blend until smooth and go. Real ingredients and functional nutrition, already blended throughout." },
];
export function HowItWorks() {
  return <section className="bg-muted"><div className="section-shell"><Reveal><div className="mb-12 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Less prep. More possibility.</p><h2 className="section-title">Your routine, simplified.</h2></div><p className="max-w-xs text-muted-foreground">Performance nutrition that fits your life.<ArrowUpRight className="ml-2 inline h-4 w-4" /></p></div></Reveal><div className="grid gap-10 md:grid-cols-3">{steps.map((s, i) => <Reveal key={s.title}><div className="mb-5 flex items-center justify-between border-t border-border pt-5"><s.icon className="h-7 w-7" strokeWidth={1.5} /><span className="text-xs text-muted-foreground">0{i + 1}</span></div><h3 className="mb-3 font-display text-xl">{s.title}</h3><p className="text-base leading-relaxed text-muted-foreground">{s.description}</p></Reveal>)}</div></div></section>;
}