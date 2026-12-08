import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StarExplorer } from "@/components/StarExplorer";
import { lineup } from "@/lib/products";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About — Forma | Better Nutrition. Less Complicated." }, { name: "description", content: "Frozen smoothie stars made with real fruits, vegetables, and functional nutrition. Just add water or milk, blend, and go." },
    { property: "og:title", content: "About — Forma" }, { property: "og:description", content: "Better Nutrition. Less Complicated." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: AboutPage,
});

function AboutPage() {
  return <main>
    <section className="section-shell grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
      <div><p className="eyebrow">About Forma · Take Shape.</p><h1 className="font-display text-5xl leading-[1.05] md:text-7xl">Better Nutrition. Less Complicated.</h1>
        <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-muted-foreground"><p>At Forma, we believe fueling your body shouldn't require a complicated routine.</p><p>That's why we created frozen smoothie stars made with real fruits, vegetables, and functional nutrition, all blended into one convenient format. Just add water or milk, blend, and go.</p></div></div>
      <div className="about-pouches" aria-hidden="true">{lineup.map((f, i) => <img key={f.slug} src={f.img} alt="" className={`about-pouch about-pouch-${i}`} />)}</div>
    </section>
    <section className="border-y border-border bg-muted"><div className="section-shell grid gap-4 md:grid-cols-3">{["No prep.", "No measuring.", "No unnecessary steps."].map((t, i) => <p key={t} className={`about-no about-no-${i}`}>{t}</p>)}</div></section>
    <section className="section-shell text-center"><p className="mx-auto max-w-3xl font-display text-4xl leading-tight md:text-6xl">Just simple nutrition, shaped around your life.</p><Button asChild variant="outline" className="mt-10 h-11 gap-4"><Link to="/products">Explore the lineup<ArrowUpRight /></Link></Button></section>
    <section className="border-t border-border"><div className="section-shell"><p className="eyebrow">The five points of Forma</p><h2 className="section-title">Purpose in every point.</h2><StarExplorer /></div></section>
  </main>;
}
