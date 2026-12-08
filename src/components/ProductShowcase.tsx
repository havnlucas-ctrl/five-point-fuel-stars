import { Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { lineup, formatPrice } from "@/lib/products";

/** Vertical scroll drives a horizontal product track on wide screens; native swipe on touch. */
export function ProductShowcase() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let raf = 0;
    const update = () => {
      const w = wrap.current, t = track.current; if (!w || !t) return;
      if (!mq.matches) { t.style.transform = ""; w.style.height = ""; return; }
      const dist = t.scrollWidth - window.innerWidth + 96;
      w.style.height = `${window.innerHeight + dist}px`;
      const p = Math.min(1, Math.max(0, -w.getBoundingClientRect().top / dist));
      t.style.transform = `translate3d(${-p * dist}px,0,0)`;
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update(); window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return <section ref={wrap} className="showcase relative bg-foreground text-background">
    <div className="showcase-pin">
      <div className="site-container pb-8 pt-16"><p className="eyebrow text-background/60">The full lineup</p><h2 className="section-title">Four flavors. Two moments.</h2></div>
      <div ref={track} className="showcase-track">{lineup.map((f, i) => <Link key={f.slug} to="/products/$slug" params={{ slug: f.slug }} className={`showcase-card flavor-art ${f.color.split(" ")[0]} group`}>
        <span className="text-xs font-semibold uppercase tracking-widest text-stage-foreground">0{i + 1} · {f.type}</span>
        <img src={f.img} alt={`${f.name} package`} loading="lazy" className="mx-auto my-4 h-64 w-auto object-contain drop-shadow-xl transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-105" />
        <div className="flex items-end justify-between text-stage-foreground"><div><h3 className="font-display text-2xl">{f.name}</h3><p className="text-sm">From {formatPrice(f.options[0]?.price ?? 0)}</p></div><ArrowUpRight /></div>
      </Link>)}</div>
    </div>
  </section>;
}
