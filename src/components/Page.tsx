import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
export function Page({ title, children }: { title: string; children: ReactNode }) {
  return <main className="min-h-[65vh] font-sans"><section className="border-b border-border bg-muted"><div className="section-shell py-16 md:py-20"><Link to="/" className="eyebrow mb-6 inline-flex items-center gap-2">Forma<ArrowUpRight className="h-3 w-3" /></Link><h1 className="font-display text-5xl leading-tight md:text-7xl">{title}</h1></div></section><section className="section-shell page-content max-w-4xl space-y-6 text-lg leading-relaxed">{children}</section></main>;
}
