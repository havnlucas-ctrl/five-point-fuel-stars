import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

export function PolicySection({ title, children }: { title: string; children: ReactNode }) {
  return <section className="border-t border-border pt-6"><h2 className="mb-3 font-display text-2xl">{title}</h2><div className="space-y-3 text-base text-muted-foreground [&_li]:ml-5 [&_ol]:list-decimal [&_ul]:list-disc [&_strong]:text-foreground">{children}</div></section>;
}
export function CareLinks() {
  return <nav aria-label="Customer Care" className="flex flex-wrap gap-3 text-sm font-semibold">{[{ l: "Customer Care", to: "/contact" }, { l: "Return & Refund Policy", to: "/returns" }, { l: "Product Warranty Policy", to: "/warranty" }, { l: "FAQ", to: "/faq" }].map(n => <Link key={n.to} to={n.to} className="rounded-full border border-border px-4 py-2 hover:bg-muted" activeProps={{ className: "bg-foreground text-background hover:bg-foreground" }}>{n.l}</Link>)}</nav>;
}
