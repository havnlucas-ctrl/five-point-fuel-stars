import { useState } from "react";
import { Snowflake, Droplets, Blend } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const steps = [
  { icon: Snowflake, title: "Pick your stars.", description: "Choose PRE for fuel before or POST for recovery after. Keep your smoothie stars frozen." },
  { icon: Droplets, title: "Add your liquid.", description: "Drop your frozen stars into a blender with fruit juice, milk or water. No produce to prep. No powders to measure." },
  { icon: Blend, title: "Blend. Take shape.", description: "Blend until smooth and go. Real ingredients and functional nutrition, already blended throughout." },
];
export function HowItWorks() {
  const [active, setActive] = useState(0);
  return <section className="routine"><div className="section-shell">
    <Reveal><p className="eyebrow">Less prep. More possibility.</p><h2 className="section-title mb-4">Your routine, simplified.</h2><p className="mb-8 max-w-md text-lg text-muted-foreground">Three steps. Tap each one to walk through it.</p></Reveal>
    <div className="routine-progress mb-8" aria-hidden="true"><span style={{ width: `${(active + 1) / steps.length * 100}%` }} /></div>
    <div role="tablist" aria-label="How Forma works" className="grid gap-5 md:grid-cols-3">{steps.map((s, i) => <Reveal key={s.title}>
      <button type="button" role="tab" aria-selected={active === i} className={`routine-step routine-${i}`} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
        <div className="mb-5 flex items-center justify-between"><span className="routine-icon"><s.icon className="h-7 w-7" strokeWidth={1.75} /></span><span className="font-display text-4xl opacity-30">0{i + 1}</span></div>
        <h3 className="mb-3 font-display text-2xl">{s.title}</h3><p className="text-base leading-relaxed text-muted-foreground">{s.description}</p>
      </button></Reveal>)}</div>
  </div></section>;
}
