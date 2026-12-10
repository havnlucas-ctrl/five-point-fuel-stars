import { useId, useState, type CSSProperties } from "react";
import { starForPouch } from "@/lib/pouch-stars";

export function PouringPouch({ src, alt, className = "", pour = false }: { src: string; alt: string; className?: string; pour?: boolean }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const star = pour ? starForPouch(src) : undefined;
  if (!pour) return <svg viewBox="0 0 500 760" width={500} height={760} className={`pouring-pouch is-static ${className}`} role="img" aria-label={alt || "Forma smoothie pouch"}><image href={src} x={0} y={0} width={500} height={760} preserveAspectRatio="none" /></svg>;
  return <svg viewBox="0 0 500 760" width={500} height={760} className={`pouring-pouch ${open ? "is-pouring" : ""} ${className}`} role="img" aria-label={alt || "Forma smoothie pouch"} tabIndex={0}
    onPointerEnter={event => { if (event.pointerType === "mouse") setOpen(true); }} onPointerLeave={event => { if (event.pointerType === "mouse") setOpen(false); }}
    onFocus={() => setOpen(true)} onBlur={() => setOpen(false)} onPointerDown={event => { if (event.pointerType !== "mouse") setOpen(value => !value); }}
    onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}>
    <defs>
      <clipPath id={`${id}-body`}><path d="M0 100 L30 94 L60 105 L90 95 L120 104 L150 95 L180 104 L210 95 L240 104 L270 95 L300 104 L330 95 L360 104 L390 95 L420 104 L450 95 L480 104 L500 98 V760 H0 Z" /></clipPath>
      <clipPath id={`${id}-strip`}><path d="M0 0 H500 V98 L480 104 L450 95 L420 104 L390 95 L360 104 L330 95 L300 104 L270 95 L240 104 L210 95 L180 104 L150 95 L120 104 L90 95 L60 105 L30 94 L0 100 Z" /></clipPath>
    </defs>
    <g className="pouch-body"><image href={src} x={0} y={0} width={500} height={760} preserveAspectRatio="none" clipPath={`url(#${id}-body)`} /></g>
    <g className="pouch-strip"><image href={src} x={0} y={0} width={500} height={760} preserveAspectRatio="none" clipPath={`url(#${id}-strip)`} /></g>
    {star && <g className="pouch-pour" aria-hidden="true">{[{ x: 70, y: 150, r: -14 }, { x: 250, y: 90, r: 10 }, { x: 410, y: 170, r: 22 }].map((spot, index) => <g key={index} className="poured-star" style={{ "--star-delay": `${.2 + index * .15}s`, "--star-x": `${spot.x - 250}px`, "--star-y": `${spot.y + 150}px`, "--star-turn": `${spot.r}deg` } as CSSProperties}>
      <image href={star} data-poured-star={star} x={170} y={-20} width={160} height={160} />
    </g>)}</g>}
  </svg>;
}