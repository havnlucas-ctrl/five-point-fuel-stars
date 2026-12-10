import { useId, useState, type CSSProperties } from "react";
import { starForPouch } from "@/lib/pouch-stars";

export function PouringPouch({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const star = starForPouch(src);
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
    {star && <g className="pouch-pour" aria-hidden="true">{Array.from({ length: 7 }, (_, index) => <g key={index} className="poured-star" style={{ "--star-delay": `${.25 + index * .14}s`, "--star-x": `${(index % 2 === 0 ? -1 : 1) * (115 + index * 22)}px`, "--star-y": `${300 + index % 3 * 110}px`, "--star-turn": `${(index % 2 === 0 ? -1 : 1) * (70 + index * 32)}deg` } as CSSProperties}>
      <image href={star} data-poured-star={star} x={210} y={65} width={80} height={80} />
    </g>)}</g>}
  </svg>;
}