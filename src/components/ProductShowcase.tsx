import { Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { lineup, formatPrice } from "@/lib/products";
import { PouringPouch } from "@/components/PouringPouch";

export function ProductShowcase() {
 const track = useRef<HTMLDivElement>(null);
 const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
 const move = (direction: number) => { const el = track.current; if (el) el.scrollBy({ left: direction * (el.clientWidth * .75), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); };
 useEffect(() => {
  const el = track.current; if (!el) return;
  const wheel = (event: WheelEvent) => { if (Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.ctrlKey) return; const delta = event.deltaY * (event.deltaMode === 1 ? 16 : 1); const canMove = delta > 0 ? el.scrollLeft < el.scrollWidth - el.clientWidth - 1 : el.scrollLeft > 1; if (canMove) { event.preventDefault(); el.scrollLeft += delta; } };
  el.addEventListener("wheel", wheel, { passive: false });
  return () => el.removeEventListener("wheel", wheel);
 }, []);
 return <section className="showcase relative bg-foreground text-background"><div className="showcase-pin">
  <div className="site-container flex flex-wrap items-end justify-between gap-6 pb-8 pt-16"><div><p className="eyebrow">The full lineup</p><h2 className="section-title">Four flavors. Two moments.</h2></div><div className="flex gap-3"><Button variant="outline" size="icon" aria-label="Previous flavors" onClick={() => move(-1)}><ArrowLeft /></Button><Button variant="outline" size="icon" aria-label="Next flavors" onClick={() => move(1)}><ArrowRight /></Button></div></div>
  <div ref={track} className="showcase-track" tabIndex={0} aria-label="Full lineup flavors" onKeyDown={e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); move(e.key === "ArrowRight" ? 1 : -1); } }}
   onPointerDown={e => { if (e.pointerType !== "mouse" || e.button !== 0) return; drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: false }; }}
   onPointerMove={e => { const d = drag.current; if (!d) return; const distance = e.clientX - d.x; if (Math.abs(distance) > 6) { d.moved = true; e.currentTarget.setPointerCapture(e.pointerId); e.currentTarget.classList.add("is-dragging"); e.currentTarget.scrollLeft = d.left - distance; } }}
   onPointerUp={e => { e.currentTarget.classList.remove("is-dragging"); if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId); }}
   onPointerLeave={() => { if (!drag.current?.moved) drag.current = null; }} onPointerCancel={e => { drag.current = null; e.currentTarget.classList.remove("is-dragging"); }}
   onClickCapture={e => { if (drag.current?.moved) { e.preventDefault(); e.stopPropagation(); } drag.current = null; }}>
   {lineup.map((f,i) => <article key={f.slug} className={`showcase-card flavor-art ${f.color.split(" ")[0]} group`}><span className="text-sm font-semibold uppercase text-stage-foreground">0{i+1} · {f.type}</span><PouringPouch pour src={f.img} alt={`${f.name} package`} className="mx-auto my-4 h-64 w-auto object-contain drop-shadow-xl" /><Link to="/products/$slug" params={{slug:f.slug}} className="flex items-end justify-between gap-3 text-stage-foreground"><div><h3 className="font-display text-3xl">{f.name}</h3><p>From {formatPrice(f.options[0]?.price ?? 0)}</p></div><ArrowUpRight className="shrink-0" /></Link></article>)}
  </div></div></section>;
}
