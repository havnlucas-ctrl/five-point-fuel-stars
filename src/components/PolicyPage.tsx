import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function CarePage({ title, children }: { title: string; children: ReactNode }) {
  return <main className="care-page"><div className="section-shell care-shell">
    <header className="care-heading"><p className="eyebrow">Customer Care</p><h1 className="section-title">{title}</h1></header>
    <div className="care-layout"><aside className="care-sidebar"><CareLinks /><a className="care-email" href="mailto:forma.ca@outlook.com">Email Forma<ArrowRight size={16} /></a></aside>
      <div className="care-content page-content">{children}<div className="care-help"><p>Still have a question?</p><Link to="/contact">Contact Forma<ArrowRight size={16} /></Link></div></div>
    </div>
  </div></main>;
}

export function PolicySection({ title, children }: { title: string; children: ReactNode }) {
  return <section className="border-t border-border pt-6"><h2 className="mb-3 font-display text-2xl">{title}</h2><div className="space-y-3 text-base text-muted-foreground [&_li]:ml-5 [&_ol]:list-decimal [&_ul]:list-disc [&_strong]:text-foreground">{children}</div></section>;
}
export function CareLinks() {
  return <nav aria-label="Customer Care pages" className="care-navigation">{[{ l: "Contact", to: "/contact" }, { l: "Returns & refunds", to: "/returns" }, { l: "Product warranty", to: "/warranty" }, { l: "FAQs", to: "/faq" }].map(n => <Link key={n.to} to={n.to} className="care-nav-link" activeProps={{ className: "is-active", "aria-current": "page" }}>{n.l}</Link>)}</nav>;
}
